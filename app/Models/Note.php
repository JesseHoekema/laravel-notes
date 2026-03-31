<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    protected $fillable = ['title', 'content', 'user_id', 'visibility'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function editRequests()
    {
        return $this->hasMany(EditRequest::class);
    }
}
