<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class LeadController extends Controller
{
    private function logActivity($action, $description = null)
    {
        ActivityLog::create([
            'user_id' => Auth::id(),
            'action' => $action,
            'description' => $description,
            'ip_address' => request()->ip(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'wa_number' => 'required|string|max:20',
            'email' => 'required|email|max:255',
            'institution' => 'required|string|max:255',
        ]);

        Lead::create($validated);

        return back()->with('success', 'Registration successful!');
    }

    public function index()
    {
        return Inertia::render('Admin/Leads/Index', [
            'leads' => Lead::latest()->get(),
        ]);
    }

    public function update(Request $request, Lead $lead)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'wa_number' => 'required|string|max:20',
            'email' => 'required|email|max:255',
            'institution' => 'required|string|max:255',
        ]);

        $lead->update($validated);

        $this->logActivity('Edit Lead', 'Admin '.Auth::user()->name." edited Lead ID #{$lead->id}");

        return back()->with('success', 'Lead updated successfully');
    }

    public function destroy(Lead $lead)
    {
        $leadId = $lead->id;
        $lead->delete();

        $this->logActivity('Delete Lead', 'Admin '.Auth::user()->name." deleted Lead ID #{$leadId}");

        return back()->with('success', 'Lead deleted successfully');
    }

    public function activityLogs()
    {
        return Inertia::render('Admin/ActivityLogs/Index', [
            'logs' => ActivityLog::with('user')->latest()->get(),
        ]);
    }
}
