<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Book;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        // Featured books
        Book::create([
            'title' => 'Book Title 1',
            'author' => 'Author 1',
            'desc' => 'A fascinating tale about adventure and mystery.',
            'img' => 'https://via.placeholder.com/200x300?text=Book+1',
            'book_link' => 'https://example.com/book1',
            'category' => 'featured',
        ]);

        Book::create([
            'title' => 'Book Title 2',
            'author' => 'Author 2',
            'desc' => 'Explore the depths of human emotion in this story.',
            'img' => 'https://via.placeholder.com/200x300?text=Book+2',
            'book_link' => 'https://example.com/book2',
            'category' => 'featured',
        ]);

        // New arrivals
        Book::create([
            'title' => 'New Book 1',
            'author' => 'Author A',
            'desc' => 'The latest bestseller captivating readers everywhere.',
            'img' => 'https://via.placeholder.com/200x300?text=New+Book+1',
            'book_link' => 'https://example.com/newbook1',
            'category' => 'new',
        ]);

        Book::create([
            'title' => 'New Book 2',
            'author' => 'Author B',
            'desc' => 'A thrilling new release that you can’t put down.',
            'img' => 'https://via.placeholder.com/200x300?text=New+Book+2',
            'book_link' => 'https://example.com/newbook2',
            'category' => 'new',
        ]);
    }
}
