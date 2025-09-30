<?php
use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AdminBookController;
use App\Http\Controllers\Api\ContactController; // <-- add this

Route::get('/books/', [BookController::class, 'allbooks']);
Route::post('/contact', [ContactController::class, 'store']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/books', [AdminBookController::class, 'store']);       // add new book
    Route::put('/books/{id}', [AdminBookController::class, 'update']); // update book
    Route::delete('/books/{id}', [AdminBookController::class, 'destroy']); // delete book
});

