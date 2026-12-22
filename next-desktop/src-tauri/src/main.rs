#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::Manager;
use tauri_plugin_dialog::DialogExt;
use tauri_plugin_notification::NotificationExt;
use tauri_plugin_fs::FsExt;

#[tauri::command]
fn ping() -> String {
    "pong".to_string()
}

#[tauri::command]
fn app_info() -> serde_json::Value {
    serde_json::json!({
        "name": "NEXT",
        "version": "1.0.0",
        "description": "Plataforma pessoal de estudos para concursos públicos",
        "developer": "Bruno",
        "platform": "Windows Desktop"
    })
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_fs::init())
        .invoke_handler(tauri::generate_handler![ping, app_info])
        .setup(|app| {
            let window = app.get_window("main").unwrap();
            window.set_title("NEXT - Plataforma de Estudos").unwrap();
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Erro ao iniciar o aplicativo NEXT");
}
