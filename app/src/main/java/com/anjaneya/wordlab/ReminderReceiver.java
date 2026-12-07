package com.anjaneya.wordlab;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Fires the daily reminder, and re-arms it after a reboot or app update. */
public class ReminderReceiver extends BroadcastReceiver {
    static final String ACTION_FIRE = "com.anjaneya.wordlab.REMIND";

    @Override
    public void onReceive(Context c, Intent intent) {
        if (ACTION_FIRE.equals(intent.getAction())) Reminders.show(c);
        Reminders.schedule(c); // next day, or re-arm after boot/update
    }
}
