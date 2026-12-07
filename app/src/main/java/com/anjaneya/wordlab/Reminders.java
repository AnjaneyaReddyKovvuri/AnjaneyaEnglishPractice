package com.anjaneya.wordlab;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

/** Daily review reminder: settings, scheduling and the notification itself. */
public final class Reminders {
    static final String PREFS = "reminders";
    static final String CHANNEL = "daily_review";
    private static final int NOTIF_ID = 1;

    private Reminders() { }

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static boolean enabled(Context c) { return prefs(c).getBoolean("on", true); }
    static int hour(Context c) { return prefs(c).getInt("hour", 19); }
    static int minute(Context c) { return prefs(c).getInt("min", 0); }

    static void save(Context c, boolean on, int hour, int min) {
        prefs(c).edit().putBoolean("on", on).putInt("hour", hour).putInt("min", min).apply();
        schedule(c);
    }

    /** The page sends what is due so the reminder can say how much there is to do. */
    static void saveSchedule(Context c, String json) {
        prefs(c).edit().putString("sched", json).apply();
    }

    private static PendingIntent alarmIntent(Context c) {
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ReminderReceiver.ACTION_FIRE);
        return PendingIntent.getBroadcast(c, 0, i,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** Schedule the next reminder (or cancel it when switched off). Inexact: no special alarm permission needed. */
    static void schedule(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = alarmIntent(c);
        am.cancel(pi);
        if (!enabled(c)) return;

        Calendar next = Calendar.getInstance();
        next.set(Calendar.HOUR_OF_DAY, hour(c));
        next.set(Calendar.MINUTE, minute(c));
        next.set(Calendar.SECOND, 0);
        next.set(Calendar.MILLISECOND, 0);
        if (next.getTimeInMillis() <= System.currentTimeMillis() + 30_000) next.add(Calendar.DAY_OF_YEAR, 1);
        // Allow up to 10 minutes of slack so the system can batch it.
        am.setWindow(AlarmManager.RTC_WAKEUP, next.getTimeInMillis(), 10 * 60_000L, pi);
    }

    static void ensureChannel(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm == null || nm.getNotificationChannel(CHANNEL) != null) return;
        NotificationChannel ch = new NotificationChannel(CHANNEL, "Daily review reminder",
                NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("A daily nudge when words are due for review");
        nm.createNotificationChannel(ch);
    }

    static String today() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    /** Returns {title, text}, or null when there is nothing to do today. */
    static String[] message(Context c) {
        String t = today();
        int due = 0, newOk = 0;
        boolean reviewedToday = false;
        try {
            JSONObject s = new JSONObject(prefs(c).getString("sched", "{}"));
            JSONArray dues = s.optJSONArray("due");
            if (dues != null) for (int i = 0; i < dues.length(); i++) if (dues.optString(i).compareTo(t) <= 0) due++;
            int unstarted = s.optInt("unstarted", 0);
            int per = s.optInt("newPer", 10);
            int usedToday = t.equals(s.optString("newDay")) ? s.optInt("newUsed", 0) : 0;
            newOk = Math.max(0, Math.min(unstarted, per - usedToday));
            reviewedToday = t.equals(s.optString("last"));
        } catch (Exception e) {
            // No data from the page yet: a first-run nudge
            return new String[]{"Time for your words", "A few minutes of review keeps new words from slipping away."};
        }
        if (due > 0) {
            int minutes = Math.max(1, Math.round((due + newOk) * 20 / 60f));
            String w = due == 1 ? "1 word is" : due + " words are";
            String extra = newOk > 0 ? " Plus " + newOk + " new " + (newOk == 1 ? "word" : "words") + "." : "";
            return new String[]{w + " waiting for review", "About " + minutes + (minutes == 1 ? " minute." : " minutes.") + extra};
        }
        if (newOk > 0 && !reviewedToday) {
            return new String[]{newOk + " new " + (newOk == 1 ? "word" : "words") + " to learn today",
                    "Nothing to review, so it is a good day to add new words."};
        }
        return null;
    }

    static void show(Context c) { show(c, false); }

    static void show(Context c, boolean test) {
        if (Build.VERSION.SDK_INT >= 33 &&
                c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        String[] m = message(c);
        if (m == null && test) m = new String[]{"Reminders are working", "You are all caught up today. Word Lab will nudge you when words are due."};
        if (m == null) return;
        ensureChannel(c);
        Intent open = new Intent(c, MainActivity.class)
                .putExtra(MainActivity.EXTRA_VIEW, "review")
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 1, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_stat_book)
                .setColor(0xFFA3182F)
                .setContentTitle(m[0])
                .setContentText(m[1])
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build();
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm != null) nm.notify(NOTIF_ID, n);
    }

    static void clear(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm != null) nm.cancel(NOTIF_ID);
    }

    static String settingsJson(Context c) {
        boolean allowed = Build.VERSION.SDK_INT < 33 ||
                c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        return "{\"on\":" + enabled(c) + ",\"hour\":" + hour(c) + ",\"min\":" + minute(c) + ",\"allowed\":" + allowed + "}";
    }
}
