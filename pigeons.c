/* Empire des Pigeons - version C, dans le terminal.
   Compiler : gcc pigeons.c -o pigeons -lm      Lancer : ./pigeons */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

#define N 10
typedef struct { const char *nom, *desc; double base, cps; int clic; int possede; } Up;

static Up ups[N] = {
    {"Gants de boulanger", "+1 miette par clic", 30, 0, 1, 0},
    {"Mamie du banc", "Parle seule, jette du pain sec", 15, 0.5, 0, 0},
    {"Touriste perdu", "Cherche la Tour Eiffel, nourrit tout le monde", 120, 4, 0, 0},
    {"Terrasse de cafe", "Les miettes de croissant tombent seules", 700, 16, 0, 0},
    {"Boulanger en greve", "Jette tout le stock, par principe", 3500, 60, 0, 0},
    {"Statue de la place", "Les pigeons s'y posent. Elle ne dit rien", 18000, 260, 0, 0},
    {"Tour Eiffel", "Un perchoir de 330 metres", 100000, 1200, 0, 0},
    {"Pigeon influenceur", "Ses abonnes sont tous des pigeons", 500000, 5500, 0, 0},
    {"Mairie capturee", "Un arrete interdit de chasser les pigeons", 2500000, 25000, 0, 0},
    {"Pigeon sur la Lune", "Visa spatial obtenu", 15000000, 130000, 0, 0},
};
static const double seuils[] = {0, 20, 100, 500, 2500, 12000, 60000, 300000, 2000000};
static const char *msgs[] = {
    "Tape 'c' pour jeter une baguette. Les pigeons feront le reste.",
    "Un pigeon te regarde. Il a l'air de te juger.",
    "Trois pigeons. Ils ont deja un groupe WhatsApp.",
    "Un monsieur en costume t'observe. C'est un pigeon deguise.",
    "La mairie t'appelle. Tu ne decroches pas.",
    "Les pigeons ont elu un porte-parole.",
    "Une rue porte ton nom : rue Miette.",
    "Tu as plus de pigeons que Paris n'a de touristes.",
    "L'Empire est total. Les baguettes tremblent.",
};

static double score = 0, total = 0;

static double cout(int i) { return ceil(ups[i].base * pow(1.15, ups[i].possede)); }
static int par_clic(void) { return 1 + ups[0].possede; }
static double par_sec(void) { double t = 0; for (int i = 0; i < N; i++) t += ups[i].cps * ups[i].possede; return t; }

static void afficher(void) {
    int m = 0;
    for (int i = 0; i < 9; i++) if (total >= seuils[i]) m = i;
    printf("\n=== EMPIRE DES PIGEONS ===\n%.0f miettes  (%.1f/s, %d par clic)\n%s\n", score, par_sec(), par_clic(), msgs[m]);
    for (int i = 0; i < N; i++)
        printf(" [%d] %-20s x%-3d %8.0f  - %s\n", i + 1, ups[i].nom, ups[i].possede, cout(i), ups[i].desc);
    printf("Commandes : c = cliquer, 1-%d = acheter, a = attendre 5 s, q = quitter\n> ", N);
}

int main(void) {
    char ligne[64];
    for (;;) {
        afficher();
        if (!fgets(ligne, sizeof ligne, stdin)) break;
        char c = ligne[0];
        if (c == 'q') break;
        if (c == 'c') { score += par_clic(); total += par_clic(); }
        else if (c == 'a') { double g = par_sec() * 5; score += g; total += g; }
        else if (atoi(ligne) >= 1 && atoi(ligne) <= N) {
            int i = atoi(ligne) - 1;
            if (score >= cout(i)) { score -= cout(i); ups[i].possede++; }
            else printf("Pas assez de miettes.\n");
        }
    }
    printf("Les pigeons te saluent. Au revoir !\n");
    return 0;
}
