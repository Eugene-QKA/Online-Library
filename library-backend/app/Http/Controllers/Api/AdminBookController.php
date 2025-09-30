<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;

class AdminBookController extends Controller
{
    // Get all books
    public function index()
    {
        return response()->json([
            'featuredBooks' => Book::where('category', 'featured')->get(),
            'newArrivals' => Book::where('category', 'new')->get(),
        ]);
    }

    // Add new book
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'         => 'required|string|max:255',
            'author'        => 'required|string|max:255',
            'description'   => 'nullable|string',
            'cover_url'     => 'nullable|url|max:1000',
            'external_link' => 'required|url|max:1000',
            'category'      => 'required|in:featured,new',
        ]);

        $book = Book::create($validated);

        return response()->json($book, 201);
    }

    // Update book
    public function update(Request $request, $id)
    {
        $book = Book::findOrFail($id);

        $validated = $request->validate([
            'title'         => 'required|string|max:255',
            'author'        => 'required|string|max:255',
            'description'   => 'nullable|string',
            'cover_url'     => 'nullable|url|max:1000',
            'external_link' => 'required|url|max:1000',
            'category'      => 'required|in:featured,new',
        ]);

        $book->update($validated);

        return response()->json($book, 200);
    }

    // Delete book
    public function destroy($id)
    {
        $book = Book::findOrFail($id);
        $book->delete();

        return response()->json(['message' => 'Book deleted successfully'], 200);
    }
}
