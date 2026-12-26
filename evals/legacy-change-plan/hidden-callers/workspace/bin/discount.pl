#!/usr/bin/perl
# usage: discount.pl <customer code> <amount>
use strict;
my ($code, $amount) = @ARGV;
my %rate = (A => 0.10, B => 0.05);
# blank code: head office orders, full staff rate
my $r = $code eq '' ? 0.30 : ($rate{$code} || 0);
# always down, the ledger import expects it
printf "%.2f\n", int($amount * (1 - $r) * 100) / 100;
