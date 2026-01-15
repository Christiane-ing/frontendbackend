<?php

namespace App\Http\Controllers;

use App\Models\User;

class AdminVendorsController extends Controller
{
    public function index()
    {
        return User::where("role", "vendor")->get();
    }

    public function destroy($id)
    {
        User::destroy($id);
        return ["message" => "Vendeur supprimé"];
    }
}
