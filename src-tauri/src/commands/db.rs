use crate::services::surreal::connect_db;

#[tauri::command]
pub async fn check_db_connection() -> Result<bool, String> {
    let _ = connect_db().await;
    Ok(true)
}

#[tauri::command]
pub async fn init_db() -> Result<(), String> {
    let db = connect_db().await;

    let data = std::fs::read_to_string("database/seed.json").map_err(|e| e.to_string())?;

    let products: Vec<serde_json::Value> =
        serde_json::from_str(&data).map_err(|e| e.to_string())?;

    db.query("DELETE product").await.unwrap();

    for item in products {
        let _: Option<serde_json::Value> = db.create("product").content(item).await.unwrap();
    }

    Ok(())
}
