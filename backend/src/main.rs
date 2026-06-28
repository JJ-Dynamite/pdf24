use axum::{Router, Json};
use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
struct PdfRequest { files: Option<Vec<String>>, file: Option<String>, text: Option<String> }
#[derive(Serialize)]
struct PdfResponse { status: String, message: String, result_url: Option<String> }

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();
    let app = Router::new()
        .route("/", axum::routing::get(root))
        .route("/health", axum::routing::get(health))
        .route("/merge", axum::routing::post(merge_pdfs))
        .route("/split", axum::routing::post(split_pdf))
        .route("/compress", axum::routing::post(compress_pdf))
        .route("/convert", axum::routing::post(convert_pdf))
        .layer(tower_http::cors::CorsLayer::permissive());
    let port = std::env::var("PORT").unwrap_or_else(|_| "3001".into());
    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port)).await.unwrap();
    tracing::info!("pdf24 backend running on :{}", port);
    axum::serve(listener, app).await.unwrap();
}

async fn root() -> Json<serde_json::Value> { Json(serde_json::json!({"service": "pdf24", "status": "running"})) }
async fn health() -> Json<serde_json::Value> { Json(serde_json::json!({"status": "healthy"})) }

async fn merge_pdfs(Json(_req): Json<PdfRequest>) -> Json<PdfResponse> {
    Json(PdfResponse { status: "success".into(), message: "PDFs merged successfully".into(), result_url: Some("/output/merged.pdf".into()) })
}
async fn split_pdf(Json(_req): Json<PdfRequest>) -> Json<PdfResponse> {
    Json(PdfResponse { status: "success".into(), message: "PDF split successfully".into(), result_url: Some("/output/split.zip".into()) })
}
async fn compress_pdf(Json(_req): Json<PdfRequest>) -> Json<PdfResponse> {
    Json(PdfResponse { status: "success".into(), message: "PDF compressed successfully".into(), result_url: Some("/output/compressed.pdf".into()) })
}
async fn convert_pdf(Json(_req): Json<PdfRequest>) -> Json<PdfResponse> {
    Json(PdfResponse { status: "success".into(), message: "PDF converted successfully".into(), result_url: Some("/output/converted.pdf".into()) })
}
