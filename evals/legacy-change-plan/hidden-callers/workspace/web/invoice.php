<?php
$tool = 'discount';
$total = exec("bin/$tool.pl " . escapeshellarg($customer) . ' ' . escapeshellarg($sum));
