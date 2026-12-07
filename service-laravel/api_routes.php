<?php

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

Route::get('/users', function () {
    DB::statement("
        CREATE TABLE IF NOT EXISTS `user` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `name` VARCHAR(100) NOT NULL,
            `password` VARCHAR(255) NOT NULL
        )
    ");

    if (DB::table('user')->count() === 0) {
        DB::table('user')->insert([
            ['name' => 'Nguyen Van A', 'password' => bcrypt('123456')],
            ['name' => 'Tran Thi B', 'password' => bcrypt('abcdef')],
        ]);
    }

    return response()->json(DB::table('user')->get());
});
