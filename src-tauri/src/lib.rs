mod commands;
mod services;

use commands::db::*;
use commands::product::*;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_products,
            create_product,
            update_product,
            delete_product,
            init_db,
            check_db_connection
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
