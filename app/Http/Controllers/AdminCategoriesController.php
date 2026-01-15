<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;

class AdminCategoriesController extends Controller
{
    public function index()
    {
        return Category::all();
    }

    public function store(Request $request)
    {
        $request->validate(["name" => "required"]);

        return Category::create($request->all());
    }

    public function update(Request $request, $id)
    {
        $cat = Category::findOrFail($id);
        $cat->update($request->all());
        return $cat;
    }

    public function destroy($id)
    {
        Category::destroy($id);
        return ["message" => "Supprimé"];
    }
}
