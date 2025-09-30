<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;

class BookController extends Controller
{
    public function allbooks()
    {
       return response()->json([
        'featuredBooks' => Book::whereCategory('featured')->get(),
        'newArrivals' => Book::whereCategory('new')->get(),
    ]);
    }
}
