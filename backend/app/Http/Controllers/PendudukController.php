<?php

namespace App\Http\Controllers;

use App\Models\Penduduk;
use Illuminate\Http\Request;

class PendudukController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data = Penduduk::all();
        return response()->json($data);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'jumlah_penduduk' => 'required|integer',
            'laki_laki' => 'required|integer',
            'perempuan' => 'required|integer',
            'kepala_keluarga' => 'required|integer',
            'penduduk_sementara' => 'required|integer',
            'mutasi_penduduk' => 'required|integer',
        ]);

        // Simpan ke database
        $penduduk = Penduduk::create($validated);

        return response()->json([
            'message' => 'Data penduduk berhasil ditambahkan',
            'data' => $penduduk,
        ], 201);
    }

    public function show($id)
    {
        $penduduk = Penduduk::findOrFail($id);
        return response()->json($penduduk);
    }

    public function update(Request $request, $id)
    {
        $penduduk = Penduduk::findOrFail($id);
        $penduduk->update($request->all());

        return response()->json([
            'message' => 'Data penduduk berhasil diperbarui',
            'data' => $penduduk,
        ]);
    }

    public function destroy($id)
    {
        $penduduk = Penduduk::findOrFail($id);
        $penduduk->delete();

        return response()->json(['message' => 'Data penduduk berhasil dihapus']);
    }
}
