@props(['message', 'label' => 'Pesan'])
@php($number = config('besuki.whatsapp'))
<a {{ $attributes->class('pill') }} href="{{ $number ? 'https://wa.me/' . $number . '?text=' . rawurlencode($message) : url('/hubungi-kami') }}">{{ $label }}</a>
