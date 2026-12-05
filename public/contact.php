<?php
// cPanel: set PORTFOLIO_SMTP_HOST, PORTFOLIO_SMTP_USER (mailbox address),
// PORTFOLIO_SMTP_PASSWORD and PORTFOLIO_INBOX outside the public document root.
// Defaults to authenticated SMTP over implicit TLS, port 465.
declare(strict_types=1);

$fa = ($_POST['lang'] ?? '') === 'fa';

function reply(int $status, bool $sent, string $en, string $persian): void {
    global $fa;
    http_response_code($status);
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['sent' => $sent]);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        $lang = $fa ? 'fa' : 'en';
        $dir = $fa ? 'rtl' : 'ltr';
        $label = $fa ? 'بازگشت به ارتباط' : 'Back to contact';
        $message = $fa ? $persian : $en;
        echo "<!doctype html><html lang='$lang' dir='$dir'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>$label</title><main><p>$message</p><a href='/$lang/#contact'>$label</a></main></html>";
    }
    exit;
}

function field(string $key, int $limit, bool $multiline = false): string {
    $input = $_POST[$key] ?? '';
    if (!is_string($input) || strlen($input) > 4 * $limit || !preg_match('//u', $input)) {
        return '';
    }
    $input = trim($input);
    if (preg_match_all('/./us', $input) > $limit || (!$multiline && preg_match('/[\r\n]/', $input))) {
        return '';
    }
    return $input;
}

function takeSlot(): bool {
    // One private, fixed-size bucket table per installation avoids accumulating IP files.
    $path = sys_get_temp_dir() . '/portfolio-contact-' . substr(hash('sha256', __DIR__), 0, 24);
    $old = umask(0077);
    $file = fopen($path, 'c+');
    umask($old);
    if (!$file || !flock($file, LOCK_EX)) {
        throw new RuntimeException('Rate limiter unavailable');
    }
    try {
        $now = time();
        $entries = json_decode(stream_get_contents($file), true) ?: [];
        $entries = array_filter($entries, static function ($v) use ($now) { return $v['until'] > $now; });
        $key = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
        $entry = $entries[$key] ?? ['until' => $now + 900, 'count' => 0];
        if ($entry['count'] >= 4 || count($entries) >= 4096 && !isset($entries[$key])) return false;
        $entry['count']++;
        $entries[$key] = $entry;
        $buffer = json_encode($entries);
        rewind($file);
        if (!ftruncate($file, 0) || fwrite($file, $buffer) !== strlen($buffer) || !fflush($file)) {
            throw new RuntimeException('Rate limiter write failed');
        }
        return true;
    } finally { fclose($file); }
}

function expectCode($socket, array $accepted): void {
    // Read every line of a multiline reply before issuing the next command.
    for ($i = 0; $i < 100; $i++) {
        $line = fgets($socket, 2048);
        if ($line === false || !preg_match('/^(\d{3})([- ])/', $line, $match)) break;
        if (!in_array((int)$match[1], $accepted, true)) break;
        if ($match[2] === ' ') return;
    }
    throw new RuntimeException('Mail server response unavailable');
}

function writeBytes($socket, string $data): void {
    while ($data !== '') {
        $length = fwrite($socket, $data);
        if (!$length) throw new RuntimeException('Mail server unavailable');
        $data = substr($data, $length);
    }
}

function command($socket, string $text, array $codes): void {
    writeBytes($socket, $text . "\r\n");
    expectCode($socket, $codes);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, false, 'Submit your message using the contact form.', 'پیام خود را از طریق فرم تماس ارسال کنید.');
}
if (!empty($_POST['website'])) reply(400, false, 'Unable to submit this form.', 'ارسال این فرم ممکن نیست.');
$name = field('name', 120);
$email = field('email', 254);
$subject = field('subject', 160);
$phone = field('phone', 40);
$message = field('message', 4000, true);
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $subject === '' || $message === '' || ((!empty($_POST['phone'])) && $phone === '')) {
    reply(422, false, 'Please check the required fields.', 'لطفاً قسمت‌های ضروری را بررسی کنید.');
}
$host = getenv('PORTFOLIO_SMTP_HOST') ?: '';
$user = getenv('PORTFOLIO_SMTP_USER') ?: '';
$password = getenv('PORTFOLIO_SMTP_PASSWORD') ?: '';
$recipient = getenv('PORTFOLIO_INBOX') ?: '';
$smtp = $password && filter_var($user, FILTER_VALIDATE_EMAIL) && filter_var($recipient, FILTER_VALIDATE_EMAIL) && filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME);
if (!$smtp) {
    // Without SMTP settings, hand the message to the server's own mail system.
    // The sender is the site's mailbox, so SPF and DKIM for the domain apply.
    $user = 'info@neginrajabi.com';
    $recipient = 'negin171378@gmail.com, info@neginrajabi.com';
    if (!function_exists('mail')) {
        reply(503, false, 'Email delivery is unavailable. Please use the email link on the contact page.', 'ارسال پیام در دسترس نیست. لطفاً از لینک ایمیل صفحه ارتباط استفاده کنید.');
    }
}
$body = "From: $name <$email>\nPhone: $phone\nSubject: $subject\n\n$message";
$domain = substr(strrchr($user, '@'), 1);
// A fixed subject keeps arbitrary UTF-8 and visitor input out of mail headers.
$headers = ["From: Portfolio <$user>", "Reply-To: $email", "Date: " . date(DATE_RFC2822), "Message-ID: <" . bin2hex(random_bytes(12)) . "@$domain>", "MIME-Version: 1.0", "Content-Type: text/plain; charset=utf-8", "Content-Transfer-Encoding: base64"];
$encoded = chunk_split(base64_encode($body), 76, "\r\n");

try {
    if (!takeSlot()) reply(429, false, 'Please try again later.', 'لطفاً کمی بعد دوباره تلاش کنید.');
    if (!$smtp) {
        // No envelope-sender argument: hosts that disable escapeshellcmd reject it.
        if (!mail($recipient, 'Portfolio enquiry', $encoded, implode("\r\n", $headers))) throw new RuntimeException('Mail unavailable');
        reply(200, true, 'Message sent. Thank you!', 'پیام شما ارسال شد. ممنونم!');
    }
    $tls = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'peer_name' => $host]]);
    $socket = stream_socket_client('tls://' . $host . ':465', $errno, $error, 8, STREAM_CLIENT_CONNECT, $tls);
    if (!$socket) throw new RuntimeException('Mail server unavailable');
    try {
        stream_set_timeout($socket, 10);
        expectCode($socket, [220]);
        command($socket, 'EHLO ' . $domain, [250]);
        command($socket, 'AUTH LOGIN', [334]);
        command($socket, base64_encode($user), [334]);
        command($socket, base64_encode($password), [235]);
        command($socket, 'MAIL FROM:<' . $user . '>', [250]);
        command($socket, 'RCPT TO:<' . $recipient . '>', [250, 251]);
        command($socket, 'DATA', [354]);
        command($socket, implode("\r\n", array_merge($headers, ["To: $recipient", 'Subject: Portfolio enquiry'])) . "\r\n\r\n" . $encoded . '.', [250]);
    } finally { fclose($socket); }
} catch (Throwable $e) {
    reply(503, false, 'Your message could not be sent. Please use the email link.', 'پیام شما ارسال نشد. لطفاً از لینک ایمیل استفاده کنید.');
}
reply(200, true, 'Message sent. Thank you!', 'پیام شما ارسال شد. ممنونم!');
