<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Penduduk extends Model
{
    use HasFactory;
    protected $table = 'penduduk';

    protected $fillable = [
        'jumlah_penduduk',
        'laki_laki',
        'perempuan',
        'kepala_keluarga',
        'penduduk_sementara',
        'mutasi_penduduk',
    ];
}
