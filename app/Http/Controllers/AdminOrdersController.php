<?php

namespace App\Http\Controllers;

use App\Models\Order;

class AdminOrdersController extends Controller
{
    public function index()
    {
        return Order::with("products")->latest()->get();
    }
}
