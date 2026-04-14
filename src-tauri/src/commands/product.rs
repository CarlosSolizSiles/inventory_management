use crate::services::surreal::connect_db;
use serde::{Deserialize, Serialize};
use surrealdb::types::{RecordId, SurrealValue};
// Importamos los tipos necesarios del crate de tipos de SurrealDB

#[derive(Debug, Serialize, Deserialize, Clone, SurrealValue)] // <-- Añadido SurrealValue
pub struct Product {
    // En v3.x, el ID debe ser RecordId para cumplir con el trait
    pub id: Option<RecordId>,
    pub name: String,
    pub brand: String,
    pub model: String,
    #[serde(rename = "originalPrice")]
    pub original_price: f64,
    #[serde(rename = "salePrice")]
    pub sale_price: f64,
    #[serde(rename = "cardPrice")]
    pub card_price: f64,
    pub stock: i32,
}

#[tauri::command]
pub async fn get_products() -> Result<Vec<Product>, String> {
    let db = connect_db().await;
    let mut result = db
        .query("SELECT * FROM product")
        .await
        .map_err(|e| e.to_string())?;

    // take() ahora funciona porque Product implementa SurrealValue
    let products: Vec<Product> = result.take(0).map_err(|e| e.to_string())?;
    Ok(products)
}

#[tauri::command]
pub async fn create_product(product: Product) -> Result<Product, String> {
    println!("{}", 2);
    let db = connect_db().await;
    println!("{}", 2);

    let mut result = db
        .query("CREATE product CONTENT $data")
        .bind(("data", product)) // Pasar por referencia es mejor práctica
        .await
        .map_err(|e| e.to_string())?;

    let mut created: Vec<Product> = result.take(0).map_err(|e| e.to_string())?;
    created
        .pop()
        .ok_or_else(|| "Error al crear producto".to_string())
}

#[tauri::command]
pub async fn update_product(id: String, product: Product) -> Result<Product, String> {
    let db = connect_db().await;

    // Construimos el RecordId correctamente como en tu ejemplo
    let rid = RecordId::new("product", id);

    let mut result = db
        .query("UPDATE $id CONTENT $data")
        .bind(("id", rid))
        .bind(("data", product))
        .await
        .map_err(|e| e.to_string())?;

    let mut updated: Vec<Product> = result.take(0).map_err(|e| e.to_string())?;
    updated
        .pop()
        .ok_or_else(|| "No se pudo actualizar".to_string())
}

#[tauri::command]
pub async fn delete_product(id: String) -> Result<(), String> {
    let db = connect_db().await;
    let query = format!("DELETE product:{}", id);

    db.query(query).await.map_err(|e| e.to_string())?;

    Ok(())
}
