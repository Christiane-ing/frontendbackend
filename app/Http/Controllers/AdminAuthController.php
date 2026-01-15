<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminAuthController extends Controller
{
   public function login(Request $request)
{
    $admin = User::where("email", $request->email)
                 ->where("role", "admin")
                 ->first();

    if (! $admin) {
        return response()->json(["error" => "Admin introuvable"], 404);
    }

    // ❌ mot de passe ignoré
    $token = $admin->createToken("admin-token")->plainTextToken;

    return response()->json([
        "message" => "Connexion forcée (dev)",
        "token" => $token,
        "admin" => $admin
    ]);
}
}

