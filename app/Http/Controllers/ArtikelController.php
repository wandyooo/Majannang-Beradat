<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Artikel;
use Illuminate\Support\Facades\Storage;

class ArtikelController extends Controller
{
    // Tampilkan semua artikel
    public function index()
    {
        $artikels = Artikel::all();
        return response()->json($artikels);
    }

    // Simpan artikel baru
    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'file'  => 'nullable|file|mimes:pdf,doc,docx,jpg,png|max:5120',
        ]);

        $filePath = $request->file('file')->store('artikels', 'public');

        $artikel = Artikel::create([
            'judul' => $request->judul,
            'file'  => $filePath,
        ]);

        return response()->json($artikel, 201);
    }

    // Tampilkan artikel tertentu
    public function show($id)
    {
        $artikel = Artikel::find($id);
        if (!$artikel) {
            return response()->json(['message' => 'Artikel tidak ditemukan'], 404);
        }
        return response()->json($artikel);
    }

    public function update(Request $request, Artikel $artikel)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'file'  => 'nullable|file|mimes:pdf,doc,docx,jpg,png|max:5120', // max 5MB
        ]);

        $data = ['judul' => $request->judul];

        if ($request->hasFile('file')) {
            $filePath = $request->file('file')->store('artikels', 'public');
            $data['file'] = $filePath;
        }

        $artikel->update($data);

        return response()->json($artikel);
    }



    // Hapus artikel
    public function destroy($id)
    {
        $artikel = Artikel::find($id);
        if (!$artikel) {
            return response()->json(['message' => 'Artikel tidak ditemukan'], 404);
        }

        // Hapus file dari storage
        if ($artikel->file) {
            Storage::disk('public')->delete($artikel->file);
        }

        $artikel->delete();
        return response()->json(['message' => 'Artikel berhasil dihapus']);
    }
}
