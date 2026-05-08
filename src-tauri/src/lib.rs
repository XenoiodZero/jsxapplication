use tauri::Manager;
use tauri_plugin_sql::{Migration, MigrationKind};

fn migrations() -> Vec<Migration> {
    vec![Migration {
        version: 1,
        description: "create_kv_table",
        sql: "CREATE TABLE IF NOT EXISTS kv (\
                namespace TEXT NOT NULL, \
                key       TEXT NOT NULL, \
                value     TEXT NOT NULL, \
                updated   INTEGER NOT NULL, \
                PRIMARY KEY (namespace, key)\
              ); \
              CREATE INDEX IF NOT EXISTS kv_ns ON kv(namespace);",
        kind: MigrationKind::Up,
    }]
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(
            tauri_plugin_sql::Builder::default()
                .add_migrations("sqlite:storage.db", migrations())
                .build(),
        )
        .setup(|app| {
            // Ensure <app_data_dir>/artifacts/ exists.
            let dir = app
                .path()
                .app_data_dir()
                .expect("app_data_dir not available")
                .join("artifacts");
            std::fs::create_dir_all(&dir).expect("create artifacts dir");
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
