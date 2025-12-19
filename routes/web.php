<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\ProductController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Product resource routes (Inertia + Vue)
Route::resource('products', ProductController::class)->middleware(['auth', 'verified']);

require __DIR__.'/settings.php';

// Public catalog page consuming fakestoreapi.com
Route::get('catalog', function () {
    return Inertia::render('Products/Catalog');
})->name('catalog');

Route::get('cart', function () {
    return Inertia::render('Products/Cart');
})->name('cart');
