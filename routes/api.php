<?php

use App\Http\Controllers\ArtikelController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BeritaController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\PendudukController;
use App\Http\Controllers\ProdukController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::post('/register', [RegisteredUserController::class, 'store']);
Route::post('/login', [AuthenticatedSessionController::class, 'store']);
Route::post('/logout', [AuthenticatedSessionController::class, 'destroy']);
Route::get('/sanctum/csrf-cookie', [\Laravel\Sanctum\Http\Controllers\CsrfCookieController::class, 'show']);

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return response()->json($request->user());
});

Route::get('berita', [BeritaController::class, 'index']);
Route::get('berita/{id_berita}', [BeritaController::class, 'show']);

// Route::get('berita/{id}', [BeritaController::class, 'show']);
Route::apiResource('penduduk', PendudukController::class);
Route::apiResource('produk', ProdukController::class);
Route::apiResource('artikel', ArtikelController::class);

// Khusus admin (harus login)
Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('berita', BeritaController::class)->except(['index', 'show']);
});
