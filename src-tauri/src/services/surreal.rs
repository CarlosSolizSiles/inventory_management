use surrealdb::engine::remote::ws::{Client, Ws};
use surrealdb::opt::auth::Root;
use surrealdb::Surreal;

pub async fn connect_db() -> Surreal<Client> {
    let db = Surreal::new::<Ws>("127.0.0.1:8000/rpc")
        .with_capacity(100_000)
        .await
        .expect("Error conectando");

    db.signin(Root {
        username: "root".to_string(),
        password: "root".to_string(),
    })
    .await
    .unwrap();

    db.use_ns("ortopedia").use_db("main").await.unwrap();

    db
}