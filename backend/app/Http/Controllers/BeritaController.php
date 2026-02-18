<?php

namespace App\Http\Controllers;

use App\Models\Berita;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BeritaController extends Controller
{
    public function index(Request $request)
    {
        // Ambil parameter role dari query string (misalnya ?role=admin_desa)
        $role = $request->query('role');

        // Jika role dikirim, filter berdasarkan role_pembuat
        $query = Berita::query();

        if ($role) {
            $query->where('role_pembuat', $role);
        }

        $beritas = $query->orderBy('tanggal', 'desc')->get()->map(function ($b) {
            // ubah path gambar jadi URL penuh agar bisa diakses dari React
            $b->gambar = $b->gambar ? url('storage/' . $b->gambar) : null;
            return $b;
        });

        return response()->json($beritas);
    }



    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'tanggal' => 'required|date',
            'deskripsi' => 'required|string',
            'gambar' => 'nullable|image|mimes:jpg,png,jpeg|max:2048',
        ]);

        $path = $request->hasFile('gambar')
            ? $request->file('gambar')->store('berita', 'public')
            : null;

        $rolePembuat = auth()->user()->role ?? 'user';

        $berita = Berita::create([
            'judul' => $request->judul,
            'tanggal' => $request->tanggal,
            'deskripsi' => $request->deskripsi,
            'role_pembuat' => $rolePembuat,
            'gambar' => $path,
        ]);

        return response()->json($berita);
    }

    public function show($id_berita)
    {
        try {
            $berita = Berita::where('id_berita', $id_berita)->first();

            if (!$berita) {
                return response()->json(['message' => 'Berita tidak ditemukan'], 404);
            }

            return response()->json($berita);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }



    public function update(Request $request, Berita $beritum)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'tanggal' => 'required|date',
            'deskripsi' => 'required|string',
            'gambar' => 'nullable|image|mimes:jpg,png,jpeg|max:2048',
        ]);

        if ($request->hasFile('gambar')) {
            if ($beritum->gambar) {
                Storage::disk('public')->delete($beritum->gambar);
            }
            $beritum->gambar = $request->file('gambar')->store('berita', 'public');
        }

        $beritum->update([
            'judul' => $request->judul,
            'tanggal' => $request->tanggal,
            'deskripsi' => $request->deskripsi,
            'gambar' => $request->hasFile('gambar') ? $request->file('gambar')->store('berita', 'public') : $beritum->gambar,
        ]);


        return response()->json($beritum);
    }

    public function destroy(Berita $beritum)
    {
        if ($beritum->gambar && Storage::disk('public')->exists($beritum->gambar)) {
            Storage::disk('public')->delete($beritum->gambar);
        }


        $beritum->delete();

        return response()->json(['message' => 'Berita berhasil dihapus']);
    }
}
