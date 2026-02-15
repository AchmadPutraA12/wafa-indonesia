<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Lead;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke()
    {
        return Inertia::render('dashboard', [
            'stats' => [
                'total_leads' => Lead::count(),
                'recent_leads' => Lead::where('created_at', '>=', now()->subDays(7))->count(),
                'total_logs' => ActivityLog::count(),
            ],
        ]);
    }
}
