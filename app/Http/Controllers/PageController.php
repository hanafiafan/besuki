<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\View;

class PageController extends Controller
{
    public function show(string $slug)
    {
        $view = 'pages.' . $slug;

        if (! View::exists($view)) {
            abort(404);
        }

        return view($view);
    }
}
