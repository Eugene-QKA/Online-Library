<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
public function up(): void
{
    Schema::create('books', function (Blueprint $table) {
        $table->id();
        $table->string('title');
        $table->string('author')->nullable();
        $table->text('description')->nullable();  // rename desc -> description
        $table->string('cover_url')->nullable();  // rename img -> cover_url
        $table->string('external_link');          // rename book_link -> external_link
        $table->enum('category', ['featured', 'new'])->default('featured'); // to separate sections
        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};
