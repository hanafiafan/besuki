<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\View;

class PageController extends Controller
{
    public function show(string $slug)
    {
        if ($slug === 'home') {
            return redirect('/', 301);
        }

        if ($page = config("besuki.empty_pages.$slug")) {
            return view('empty', $page);
        }

        $view = 'pages.' . $slug;

        if (! View::exists($view)) {
            abort(404);
        }

        return view($view);
    }
}
