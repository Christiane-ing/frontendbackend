<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class VendorAuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|min:6',
        ]);

        $vendor = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => 'vendor',
        ]);

        return response()->json([
            'message' => 'Vendeur créé avec succès',
            'vendor'  => $vendor
        ], 201);
    }
    public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    $vendor = User::where('email', $request->email)
                  ->where('role', 'vendor')
                  ->first();

    if (!$vendor || !Hash::check($request->password, $vendor->password)) {
        return response()->json(['message' => 'Identifiants invalides'], 401);
    }

    $token = $vendor->createToken('vendorToken')->plainTextToken;

    return response()->json([
        'message' => 'Connexion réussie',
        'token'   => $token,
        'vendor'  => $vendor
    ]);
}

}
