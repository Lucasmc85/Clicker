"""Empire des Pigeons - progression hors ligne : les pigeons travaillent quand tu fermes (24 h max).
Chargement de sauvegarde robuste (v6.17) : un fichier illisible est mis de côté en .corrompue."""
import json, math, os, random, time, tkinter as tk

# Dans ton dossier personnel : la sauvegarde survit même si le script est lancé depuis un zip ou un dossier temporaire
SAVE = os.path.join(os.path.expanduser("~"), ".empire-des-pigeons.json")

# (id, nom, description, coût de base, miettes/s, bonus par clic)
UPS = [
    ("gants", "Gants de boulanger", "+1 miette par clic", 30, 0, 1),
    ("mamie", "Mamie du banc", "Parle seule, jette du pain sec", 15, 0.5, 0),
    ("touriste", "Touriste perdu", "Cherche la Tour Eiffel, nourrit tout le monde", 120, 4, 0),
    ("terrasse", "Terrasse de café", "Les miettes de croissant tombent seules", 700, 16, 0),
    ("greve", "Boulanger en grève", "Jette tout le stock, par principe", 3500, 60, 0),
    ("statue", "Statue de la place", "Les pigeons s'y posent. Elle ne dit rien", 18000, 260, 0),
    ("tour", "Tour Eiffel", "Un perchoir de 330 mètres", 100000, 1200, 0),
    ("influ", "Pigeon influenceur", "Ses abonnés sont tous des pigeons", 500000, 5500, 0),
    ("mairie", "Mairie capturée", "Un arrêté interdit de chasser les pigeons", 2500000, 25000, 0),
    ("lune", "Pigeon sur la Lune", "Visa spatial obtenu. Personne ne sait comment", 15000000, 130000, 0),
]
MSGS = [
    (0, "Clique sur la baguette. Les pigeons feront le reste."),
    (20, "Un pigeon te regarde. Il a l'air de te juger."),
    (100, "Trois pigeons. Ils ont déjà un groupe WhatsApp."),
    (500, "Un monsieur en costume t'observe. C'est un pigeon déguisé."),
    (2500, "La mairie t'appelle. Tu ne décroches pas."),
    (12000, "Les pigeons ont élu un porte-parole."),
    (60000, "Une rue porte ton nom : rue Miette."),
    (300000, "Tu as plus de pigeons que Paris n'a de touristes."),
    (2000000, "L'Empire est total. Les baguettes tremblent."),
]

class Jeu:
    def __init__(self, root):
        self.root = root
        root.title("Empire des Pigeons")
        self.score, self.total, self.owned = 0.0, 0.0, {}
        self.t0, self.absence = None, ""
        self.clicks, self.chats, self.ach = 0, 0, {}
        self.charger()
        if self.t0:
            g = self.par_sec() * min(time.time() - self.t0, 86400)
            if g >= 1:
                self.score += g
                self.total += g
                self.absence = f"Pendant ton absence, les pigeons ont ramassé {g:,.0f} miettes.".replace(",", " ")
        self.lbl_score = tk.Label(root, font=("Helvetica", 22, "bold"))
        self.lbl_score.pack(pady=(12, 0))
        self.lbl_rate = tk.Label(root, fg="gray40")
        self.lbl_rate.pack()
        self.lbl_away = tk.Label(root, text=self.absence, fg="#2f8f83")
        self.lbl_away.pack()
        self.lbl_toast = tk.Label(root, text="", fg="#b8860b", font=("Helvetica", 11, "bold"))
        self.lbl_toast.pack()
        tk.Button(root, text="🥖", font=("Helvetica", 64), command=self.clic).pack(pady=8)
        self.lbl_msg = tk.Label(root, fg="#8a4fd0", wraplength=420, font=("Helvetica", 11, "bold"))
        self.lbl_msg.pack()
        self.btns = {}
        for u in UPS:
            b = tk.Button(root, anchor="w", width=56, command=lambda u=u: self.acheter(u))
            b.pack(padx=10, pady=2)
            self.btns[u[0]] = b
        self.maj()
        self.tick()
        self.planifier_chat()

    def cout(self, u):
        return math.ceil(u[3] * 1.15 ** self.owned.get(u[0], 0))

    def par_clic(self):
        return 1 + self.owned.get("gants", 0)

    def par_sec(self):
        return sum(u[4] * self.owned.get(u[0], 0) for u in UPS)

    def clic(self):
        self.score += self.par_clic()
        self.total += self.par_clic()
        self.clicks += 1
        self.maj()

    def acheter(self, u):
        c = self.cout(u)
        if self.score >= c:
            self.score -= c
            self.owned[u[0]] = self.owned.get(u[0], 0) + 1
            self.maj()
            self.sauver()

    def tick(self):
        g = self.par_sec() * 0.25
        self.score += g
        self.total += g
        self.maj()
        self.succes()
        self.n = getattr(self, "n", 0) + 1
        if self.n % 20 == 0:
            self.sauver()
        self.root.after(250, self.tick)

    def maj(self):
        self.lbl_score.config(text=f"{self.score:,.0f} miettes".replace(",", " "))
        self.lbl_rate.config(text=f"{self.par_sec():g} par seconde · {self.par_clic()} par clic")
        msg = [m for s, m in MSGS if self.total >= s][-1]
        self.lbl_msg.config(text=msg)
        for u in UPS:
            n = self.owned.get(u[0], 0)
            b = self.btns[u[0]]
            b.config(text=f"{u[1]} ×{n} — {u[2]}  [{self.cout(u)}]",
                     state="normal" if self.score >= self.cout(u) else "disabled")

    def succes(self):
        regles = [
            ("Première miette", self.clicks >= 1),
            ("Crampe à l'index (100 clics)", self.clicks >= 100),
            ("Mamie de compagnie", self.owned.get("mamie", 0) >= 1),
            ("Syndicat des boulangers (3 grèves)", self.owned.get("greve", 0) >= 3),
            ("Chat repoussé", self.chats >= 1),
            ("Rue Miette (60 000 miettes)", self.total >= 60000),
            ("Perchés : tu possèdes la Tour Eiffel", self.owned.get("tour", 0) >= 1),
            ("Collectionneur (25 achats)", sum(self.owned.values()) >= 25),
            ("Million de miettes", self.total >= 1e6),
        ]
        for nom, ok in regles:
            if ok and nom not in self.ach:
                self.ach[nom] = True
                self.toast("🏅 Succès débloqué : " + nom, 6000)
                self.sauver()

    def toast(self, msg, duree=3500):
        self.lbl_toast.config(text=msg)
        if hasattr(self, "_toast_id"):
            self.root.after_cancel(self._toast_id)
        self._toast_id = self.root.after(duree, lambda: self.lbl_toast.config(text=""))

    def planifier_chat(self):
        self.root.after(random.randint(45000, 90000), self.chat)

    def chat(self):
        fini = []
        btn = tk.Button(self.root, text="🐈 Un chat rôde ! Clique pour le chasser", fg="#8a4fd0")
        btn.pack(pady=4)

        def fin(ok):
            if fini:
                return
            fini.append(True)
            btn.destroy()
            if ok:
                g = max(50, self.par_sec() * 60)
                self.score += g
                self.total += g
                self.chats += 1
                self.toast(f"Chat repoussé ! +{g:,.0f} miettes".replace(",", " "))
            else:
                perte = int(self.score * 0.03)
                self.score -= perte
                if perte > 0:
                    self.toast(f"Le chat a mangé {perte:,} miettes.".replace(",", " "))
            self.maj()
            self.sauver()
            self.planifier_chat()

        btn.config(command=lambda: fin(True))
        self.root.after(6000, lambda: fin(False))

    def sauver(self):
        try:
            with open(SAVE, "w", encoding="utf-8") as f:
                json.dump({"score": self.score, "total": self.total, "owned": self.owned, "t": time.time(), "clicks": self.clicks, "chats": self.chats, "ach": self.ach}, f)
        except OSError:
            pass

    def charger(self):
        try:
            with open(SAVE, encoding="utf-8") as f:
                d = json.load(f)
            if not isinstance(d, dict):
                raise ValueError("format")

            def nb(v, entier=False, cap=1e300):
                ok = isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v) and v >= 0
                return (int(min(v, cap)) if entier else float(min(v, cap))) if ok else 0

            own = d.get("owned") if isinstance(d.get("owned"), dict) else {}
            self.score, self.total = nb(d.get("score")), nb(d.get("total"))
            self.owned = {u[0]: nb(own.get(u[0]), True, 4000) for u in UPS if nb(own.get(u[0]), True, 4000)}
            t = d.get("t")
            ok_t = isinstance(t, (int, float)) and not isinstance(t, bool) and 0 < t <= time.time()
            self.t0 = t if ok_t else None
            self.clicks, self.chats = nb(d.get("clicks"), True), nb(d.get("chats"), True)
            ach = d.get("ach") if isinstance(d.get("ach"), dict) else {}
            self.ach = {k: True for k, v in ach.items() if isinstance(k, str) and v is True}
        except FileNotFoundError:
            pass
        except (OSError, ValueError, TypeError, AttributeError):
            try:
                os.replace(SAVE, SAVE + ".corrompue")  # garde une copie du fichier illisible
            except OSError:
                pass

if __name__ == "__main__":
    root = tk.Tk()
    jeu = Jeu(root)
    jeu.sauver()
    root.protocol("WM_DELETE_WINDOW", lambda: (jeu.sauver(), root.destroy()))
    root.mainloop()
