"""Lance le jeu sur une vraie adresse locale (http://localhost:8765) pour que le navigateur
garde ta partie. Double-clique sur ce fichier (ou : python lancer.py), puis laisse la fenêtre ouverte.
Pour quitter : ferme la fenêtre ou fais Ctrl+C. Ouvre toujours le jeu avec ce lanceur."""
import http.server, os, socketserver, sys, webbrowser

PORT = 8765
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Silencieux(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        # Le jeu est en plusieurs fichiers : on évite qu'une ancienne version reste en cache après une mise à jour
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

socketserver.TCPServer.allow_reuse_address = True
try:
    serveur = socketserver.TCPServer(("127.0.0.1", PORT), Silencieux)
except OSError:
    print(f"Le port {PORT} est déjà utilisé : le jeu tourne peut-être déjà. Ouvre http://localhost:{PORT}/index.html")
    input("Appuie sur Entrée pour fermer.")
    sys.exit(1)

url = f"http://localhost:{PORT}/index.html"
print(f"Empire des Pigeons est ouvert sur {url}")
print("Laisse cette fenêtre ouverte pendant que tu joues (Ctrl+C pour arrêter).")
webbrowser.open(url)
try:
    serveur.serve_forever()
except KeyboardInterrupt:
    pass
