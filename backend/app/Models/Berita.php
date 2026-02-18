<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Berita extends Model
{
    use HasFactory;
    protected $table = 'beritas'; // pastikan sesuai nama tabel di database
    protected $primaryKey = 'id_berita';
    protected $fillable = [
        'judul',
        'tanggal',
        'deskripsi',
        'role_pembuat',
        'gambar',
    ];
}
