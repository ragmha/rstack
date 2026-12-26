<?php
function discounted(string $code, string $amount): string {
    return trim(shell_exec('bin/discount.pl ' . escapeshellarg($code) . ' ' . escapeshellarg($amount)));
}
