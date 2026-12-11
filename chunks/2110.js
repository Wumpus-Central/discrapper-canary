let i = {
    IN_APP: new Set([
        "application",
        "first_dm",
        "guild",
        "guild_directory_entry",
        "guild_discovery",
        "guild_scheduled_event",
        "message",
        "report_to_mod_message",
        "stage_channel",
        "user",
        "voice_call",
        "widget",
    ]),
    REPORT_TO_MOD: new Set(["report_to_mod_message"]),
    UNAUTHENTICATED: new Set(["guild_urf", "media_takedown", "message_urf", "user_urf"]),
    CONSOLE: new Set(["playstation_console_voice", "xbox_console_voice"]),
};
n.d(t, {}, { x: i });
