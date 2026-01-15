<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    // 📍 Lister tous les produits
    public function index()
    {
        $products = Product::orderBy('created_at', 'desc')->get();
        return response()->json($products);
    }

    // 📍 Afficher un produit
    public function show($id)
    {
        $product = Product::findOrFail($id);
        return response()->json($product);
    }

    // 📍 Ajouter un produit
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('products', 'public');
        }

        $product = Product::create([
            'name' => $request->name,
            'description' => $request->description,
            'price' => $request->price,
            'stock' => $request->stock,
            'image_url' => $imagePath ? asset('storage/' . $imagePath) : null,
        ]);

        return response()->json(['message' => 'Produit ajouté avec succès', 'product' => $product]);
    }
    public function vendorProducts()
{
    return Product::where('vendor_id', auth()->id())->get();
}


    // 📍 Mettre à jour un produit
    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $product->update($request->only(['name', 'description', 'price', 'stock']));

        // Si une nouvelle image est envoyée
        if ($request->hasFile('image')) {
            if ($product->image_url) {
                $oldPath = str_replace(asset('storage/'), '', $product->image_url);
                Storage::disk('public')->delete($oldPath);
            }
            $imagePath = $request->file('image')->store('products', 'public');
            $product->update(['image_url' => asset('storage/' . $imagePath)]);
        }

        return response()->json(['message' => 'Produit mis à jour avec succès', 'product' => $product]);
    }

    // 📍 Supprimer un produit
    public function destroy($id)
    {
        $product = Product::findOrFail($id);

        if ($product->image_url) {
            $path = str_replace(asset('storage/'), '', $product->image_url);
            Storage::disk('public')->delete($path);
        }

        $product->delete();

        return response()->json(['message' => 'Produit supprimé avec succès']);
    }
}
