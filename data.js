const MATCHS = [[1, "ven. 25 sept.", "JDA Dijon", 81, 72, "SIG Strasbourg", true], [1, "sam. 26 sept.", "Boulazac Basket", 79, 81, "Chorale Roanne", true], [1, "sam. 26 sept.", "Élan Chalon", 82, 74, "Limoges CSP", true], [1, "sam. 26 sept.", "Saint-Quentin BB", 106, 103, "JL Bourg", true], [1, "sam. 26 sept.", "BCM Gravelines-Dunkerque", 97, 103, "Le Mans Sarthe Basket", true], [1, "sam. 26 sept.", "Nanterre 92", 78, 64, "Élan Béarnais", true], [1, "dim. 27 sept.", "SLUC Nancy", 73, 78, "Paris Basketball", true], [1, "dim. 27 sept.", "Cholet Basket", 85, 97, "LDLC ASVEL", true], [2, "ven. 2 oct.", "Chorale Roanne", 93, 83, "Nanterre 92", true], [2, "sam. 3 oct.", "SIG Strasbourg", 87, 75, "Boulazac Basket", true], [2, "sam. 3 oct.", "SLUC Nancy", 76, 85, "Cholet Basket", true], [2, "sam. 3 oct.", "Élan Béarnais", 61, 89, "JDA Dijon", true], [2, "sam. 3 oct.", "Limoges CSP", 92, 75, "Saint-Quentin BB", true], [2, "sam. 3 oct.", "JL Bourg", 90, 77, "Élan Chalon", true], [2, "dim. 4 oct.", "BCM Gravelines-Dunkerque", 65, 70, "LDLC ASVEL", true], [2, "dim. 4 oct.", "Le Mans Sarthe Basket", 101, 103, "Paris Basketball", true], [3, "ven. 9 oct.", "JDA Dijon", 108, 96, "Limoges CSP", true], [3, "sam. 10 oct.", "Cholet Basket", 85, 79, "Élan Béarnais", true], [3, "sam. 10 oct.", "Nanterre 92", 101, 73, "BCM Gravelines-Dunkerque", true], [3, "sam. 10 oct.", "Élan Chalon", 108, 67, "SLUC Nancy", true], [3, "sam. 10 oct.", "Boulazac Basket", 84, 73, "JL Bourg", true], [3, "dim. 11 oct.", "Saint-Quentin BB", 87, 98, "Le Mans Sarthe Basket", true], [3, "dim. 11 oct.", "Paris Basketball", 98, 84, "SIG Strasbourg", true], [3, "dim. 11 oct.", "LDLC ASVEL", 96, 77, "Chorale Roanne", true], [4, "ven. 16 oct.", "SIG Strasbourg", 72, 70, "Chorale Roanne", true], [4, "sam. 17 oct.", "SLUC Nancy", 80, 65, "Nanterre 92", true], [4, "sam. 17 oct.", "Élan Béarnais", 102, 89, "Saint-Quentin BB", true], [4, "sam. 17 oct.", "Cholet Basket", 77, 86, "Élan Chalon", true], [4, "sam. 17 oct.", "Limoges CSP", 94, 97, "LDLC ASVEL", true], [4, "dim. 18 oct.", "BCM Gravelines-Dunkerque", 83, 92, "JDA Dijon", true], [4, "dim. 18 oct.", "Paris Basketball", 90, 75, "Boulazac Basket", true], [4, "dim. 18 oct.", "Le Mans Sarthe Basket", 91, 90, "JL Bourg", true], [5, "ven. 23 oct.", "Saint-Quentin BB", 81, 91, "JDA Dijon", true], [5, "sam. 24 oct.", "Boulazac Basket", 72, 97, "Le Mans Sarthe Basket", true], [5, "sam. 24 oct.", "JL Bourg", 89, 81, "BCM Gravelines-Dunkerque", true], [5, "sam. 24 oct.", "Élan Chalon", 106, 79, "SIG Strasbourg", true], [5, "sam. 24 oct.", "Nanterre 92", 86, 69, "Cholet Basket", true], [5, "dim. 25 oct.", "Chorale Roanne", 75, 96, "Paris Basketball", true], [5, "dim. 25 oct.", "LDLC ASVEL", 78, 74, "SLUC Nancy", true], [5, "dim. 25 oct.", "Élan Béarnais", 85, 81, "Limoges CSP", true], [6, "ven. 30 oct.", "JDA Dijon", 94, 108, "SLUC Nancy", true], [6, "sam. 31 oct.", "BCM Gravelines-Dunkerque", 69, 89, "Chorale Roanne", true], [6, "sam. 31 oct.", "Le Mans Sarthe Basket", 106, 97, "Élan Béarnais", true], [6, "sam. 31 oct.", "Limoges CSP", 89, 99, "Boulazac Basket", true], [6, "sam. 31 oct.", "SIG Strasbourg", 88, 82, "Cholet Basket", true], [6, "sam. 31 oct.", "JL Bourg", 98, 101, "Nanterre 92", true], [6, "dim. 1 nov.", "Saint-Quentin BB", 99, 94, "LDLC ASVEL", true], [6, "dim. 1 nov.", "Paris Basketball", 116, 112, "Élan Chalon", true], [7, "ven. 6 nov.", "Boulazac Basket", 83, 69, "BCM Gravelines-Dunkerque", true], [7, "sam. 7 nov.", "Cholet Basket", 71, 97, "JDA Dijon", true], [7, "sam. 7 nov.", "Chorale Roanne", 80, 68, "Saint-Quentin BB", true], [7, "sam. 7 nov.", "Nanterre 92", 93, 81, "Élan Chalon", true], [7, "sam. 7 nov.", "SLUC Nancy", 77, 79, "Limoges CSP", true], [7, "sam. 7 nov.", "LDLC ASVEL", 106, 97, "Élan Béarnais", true], [7, "dim. 8 nov.", "Paris Basketball", 107, 77, "JL Bourg", true], [7, "dim. 8 nov.", "SIG Strasbourg", 69, 94, "Le Mans Sarthe Basket", true], [8, "ven. 13 nov.", "Élan Béarnais", 84, 89, "SIG Strasbourg", true], [8, "sam. 14 nov.", "Élan Chalon", 97, 74, "Boulazac Basket", true], [8, "sam. 14 nov.", "Saint-Quentin BB", 75, 81, "Cholet Basket", true], [8, "sam. 14 nov.", "JL Bourg", 77, 90, "Chorale Roanne", true], [8, "sam. 14 nov.", "Limoges CSP", 82, 97, "Paris Basketball", true], [8, "dim. 15 nov.", "BCM Gravelines-Dunkerque", 96, 89, "SLUC Nancy", true], [8, "dim. 15 nov.", "JDA Dijon", 91, 101, "Nanterre 92", true], [8, "dim. 15 nov.", "Le Mans Sarthe Basket", 109, 93, "LDLC ASVEL", true], [9, "ven. 20 nov.", "Chorale Roanne", 85, 82, "Limoges CSP", true], [9, "ven. 20 nov.", "JDA Dijon", 93, 77, "Le Mans Sarthe Basket", true], [9, "sam. 21 nov.", "Élan Chalon", 104, 89, "Saint-Quentin BB", true], [9, "sam. 21 nov.", "SLUC Nancy", 84, 70, "Élan Béarnais", true], [9, "sam. 21 nov.", "Cholet Basket", 86, 81, "Boulazac Basket", true], [9, "sam. 21 nov.", "Nanterre 92", 71, 79, "SIG Strasbourg", true], [9, "dim. 22 nov.", "Paris Basketball", 113, 87, "BCM Gravelines-Dunkerque", true], [9, "dim. 22 nov.", "LDLC ASVEL", 91, 101, "JL Bourg", true], [10, "sam. 5 déc.", "Saint-Quentin BB", 77, 113, "Nanterre 92", true], [10, "sam. 5 déc.", "Boulazac Basket", 72, 82, "SLUC Nancy", true], [10, "sam. 5 déc.", "Le Mans Sarthe Basket", 100, 77, "Chorale Roanne", true], [10, "sam. 5 déc.", "BCM Gravelines-Dunkerque", 83, 79, "Élan Chalon", true], [10, "sam. 5 déc.", "Limoges CSP", 94, 75, "Cholet Basket", true], [10, "sam. 5 déc.", "JL Bourg", 90, 87, "JDA Dijon", true], [10, "dim. 6 déc.", "SIG Strasbourg", 87, 90, "LDLC ASVEL", true], [10, "dim. 6 déc.", "Élan Béarnais", 82, 87, "Paris Basketball", true], [11, "ven. 11 déc.", "Chorale Roanne", 79, 56, "Élan Béarnais", true], [11, "sam. 12 déc.", "Cholet Basket", 87, 81, "JL Bourg", true], [11, "sam. 12 déc.", "SIG Strasbourg", 102, 107, "BCM Gravelines-Dunkerque", true], [11, "sam. 12 déc.", "Élan Chalon", 100, 107, "Le Mans Sarthe Basket", true], [11, "sam. 12 déc.", "SLUC Nancy", 94, 95, "Saint-Quentin BB", true], [11, "sam. 12 déc.", "Nanterre 92", 95, 79, "Limoges CSP", true], [11, "dim. 13 déc.", "JDA Dijon", 99, 95, "Boulazac Basket", true], [11, "dim. 13 déc.", "LDLC ASVEL", 89, 108, "Paris Basketball", true], [12, "ven. 18 déc.", "Chorale Roanne", 93, 87, "SLUC Nancy", true], [12, "sam. 19 déc.", "Boulazac Basket", 99, 94, "Saint-Quentin BB", true], [12, "sam. 19 déc.", "Élan Béarnais", 105, 85, "Élan Chalon", true], [12, "sam. 19 déc.", "BCM Gravelines-Dunkerque", 83, 93, "Cholet Basket", true], [12, "sam. 19 déc.", "JL Bourg", 86, 90, "SIG Strasbourg", true], [12, "dim. 20 déc.", "Le Mans Sarthe Basket", 103, 83, "Limoges CSP", true], [12, "dim. 20 déc.", "LDLC ASVEL", 80, 74, "Nanterre 92", true], [12, "dim. 20 déc.", "Paris Basketball", 97, 68, "JDA Dijon", true], [13, "mar. 27 oct.", "Saint-Quentin BB", 94, 98, "SIG Strasbourg", true], [13, "mar. 3 nov.", "Cholet Basket", 94, 90, "Paris Basketball", true], [13, "jeu. 17 déc.", "Nanterre 92", 96, 89, "Le Mans Sarthe Basket", true]];
const A_VENIR = [[13, "mar. 22 déc. 20:00", "Élan Béarnais", "Boulazac Basket"], [13, "mer. 23 déc. 20:00", "Limoges CSP", "BCM Gravelines-Dunkerque"], [13, "mer. 23 déc. 20:30", "JDA Dijon", "Chorale Roanne"], [13, "lun. 28 déc. 18:30", "Élan Chalon", "LDLC ASVEL"], [13, "dim. 3 janv. 17:00", "SLUC Nancy", "JL Bourg"], [14, "sam. 26 déc. 17:30", "SIG Strasbourg", "SLUC Nancy"], [14, "sam. 26 déc. 18:30", "Chorale Roanne", "Élan Chalon"], [14, "sam. 26 déc. 18:30", "Paris Basketball", "Saint-Quentin BB"], [14, "sam. 26 déc. 20:30", "LDLC ASVEL", "JDA Dijon"], [14, "dim. 27 déc. 16:00", "Boulazac Basket", "Nanterre 92"], [14, "dim. 27 déc. 16:00", "BCM Gravelines-Dunkerque", "Élan Béarnais"], [14, "dim. 27 déc. 16:30", "JL Bourg", "Limoges CSP"], [14, "dim. 27 déc. 18:30", "Le Mans Sarthe Basket", "Cholet Basket"], [15, "ven. 8 janv. 20:00", "JDA Dijon", "Élan Chalon"], [15, "sam. 9 janv. 18:00", "Saint-Quentin BB", "BCM Gravelines-Dunkerque"], [15, "sam. 9 janv. 18:00", "Limoges CSP", "SIG Strasbourg"], [15, "sam. 9 janv. 18:30", "Élan Béarnais", "JL Bourg"], [15, "sam. 9 janv. 18:30", "SLUC Nancy", "Le Mans Sarthe Basket"], [15, "sam. 9 janv. 20:30", "Cholet Basket", "Chorale Roanne"], [15, "dim. 10 janv. 16:30", "Boulazac Basket", "LDLC ASVEL"], [15, "dim. 10 janv. 19:00", "Nanterre 92", "Paris Basketball"], [16, "ven. 15 janv. 20:00", "Élan Chalon", "BCM Gravelines-Dunkerque"], [16, "sam. 16 janv. 18:00", "Le Mans Sarthe Basket", "Saint-Quentin BB"], [16, "sam. 16 janv. 18:00", "Élan Béarnais", "Nanterre 92"], [16, "sam. 16 janv. 18:30", "SIG Strasbourg", "JL Bourg"], [16, "sam. 16 janv. 18:30", "Cholet Basket", "SLUC Nancy"], [16, "sam. 16 janv. 20:30", "Paris Basketball", "LDLC ASVEL"], [16, "dim. 17 janv. 16:30", "Chorale Roanne", "Boulazac Basket"], [16, "dim. 17 janv. 19:00", "Limoges CSP", "JDA Dijon"], [17, "ven. 22 janv. 20:00", "Saint-Quentin BB", "Élan Béarnais"], [17, "sam. 23 janv. 18:00", "SLUC Nancy", "Élan Chalon"], [17, "sam. 23 janv. 18:00", "Nanterre 92", "Chorale Roanne"], [17, "sam. 23 janv. 18:30", "Le Mans Sarthe Basket", "Boulazac Basket"], [17, "sam. 23 janv. 18:30", "JL Bourg", "Cholet Basket"], [17, "sam. 23 janv. 20:30", "LDLC ASVEL", "SIG Strasbourg"], [17, "dim. 24 janv. 16:30", "BCM Gravelines-Dunkerque", "Limoges CSP"], [17, "dim. 24 janv. 19:00", "JDA Dijon", "Paris Basketball"], [18, "ven. 29 janv. 20:00", "Élan Béarnais", "Le Mans Sarthe Basket"], [18, "sam. 30 janv. 18:00", "Chorale Roanne", "JDA Dijon"], [18, "sam. 30 janv. 18:00", "Limoges CSP", "SLUC Nancy"], [18, "sam. 30 janv. 18:30", "Cholet Basket", "BCM Gravelines-Dunkerque"], [18, "sam. 30 janv. 18:30", "SIG Strasbourg", "Saint-Quentin BB"], [18, "sam. 30 janv. 20:30", "Élan Chalon", "Nanterre 92"], [18, "dim. 31 janv. 16:30", "Boulazac Basket", "Paris Basketball"], [18, "dim. 31 janv. 19:00", "JL Bourg", "LDLC ASVEL"], [19, "vers le 6 févr. (horaire à confirmer)", "Boulazac Basket", "Cholet Basket"], [19, "vers le 6 févr. (horaire à confirmer)", "BCM Gravelines-Dunkerque", "JL Bourg"], [19, "vers le 6 févr. (horaire à confirmer)", "LDLC ASVEL", "Élan Chalon"], [19, "vers le 6 févr. (horaire à confirmer)", "JDA Dijon", "Élan Béarnais"], [19, "vers le 6 févr. (horaire à confirmer)", "Le Mans Sarthe Basket", "SIG Strasbourg"], [19, "vers le 6 févr. (horaire à confirmer)", "Paris Basketball", "Limoges CSP"], [19, "vers le 6 févr. (horaire à confirmer)", "Nanterre 92", "SLUC Nancy"], [19, "vers le 6 févr. (horaire à confirmer)", "Saint-Quentin BB", "Chorale Roanne"], [20, "vers le 13 févr. (horaire à confirmer)", "LDLC ASVEL", "Boulazac Basket"], [20, "vers le 13 févr. (horaire à confirmer)", "JL Bourg", "Le Mans Sarthe Basket"], [20, "vers le 13 févr. (horaire à confirmer)", "Élan Chalon", "JDA Dijon"], [20, "vers le 13 févr. (horaire à confirmer)", "Cholet Basket", "Saint-Quentin BB"], [20, "vers le 13 févr. (horaire à confirmer)", "SLUC Nancy", "BCM Gravelines-Dunkerque"], [20, "vers le 13 févr. (horaire à confirmer)", "Limoges CSP", "Nanterre 92"], [20, "vers le 13 févr. (horaire à confirmer)", "Paris Basketball", "Élan Béarnais"], [20, "vers le 13 févr. (horaire à confirmer)", "Chorale Roanne", "SIG Strasbourg"], [21, "vers le 6 mars (horaire à confirmer)", "Boulazac Basket", "Limoges CSP"], [21, "vers le 6 mars (horaire à confirmer)", "JDA Dijon", "JL Bourg"], [21, "vers le 6 mars (horaire à confirmer)", "SIG Strasbourg", "Élan Chalon"], [21, "vers le 6 mars (horaire à confirmer)", "Chorale Roanne", "Cholet Basket"], [21, "vers le 6 mars (horaire à confirmer)", "Le Mans Sarthe Basket", "BCM Gravelines-Dunkerque"], [21, "vers le 6 mars (horaire à confirmer)", "Nanterre 92", "LDLC ASVEL"], [21, "vers le 6 mars (horaire à confirmer)", "Élan Béarnais", "SLUC Nancy"], [21, "vers le 6 mars (horaire à confirmer)", "Saint-Quentin BB", "Paris Basketball"], [22, "vers le 13 mars (horaire à confirmer)", "BCM Gravelines-Dunkerque", "Boulazac Basket"], [22, "vers le 13 mars (horaire à confirmer)", "JL Bourg", "Saint-Quentin BB"], [22, "vers le 13 mars (horaire à confirmer)", "Élan Chalon", "Paris Basketball"], [22, "vers le 13 mars (horaire à confirmer)", "Cholet Basket", "Nanterre 92"], [22, "vers le 13 mars (horaire à confirmer)", "SLUC Nancy", "JDA Dijon"], [22, "vers le 13 mars (horaire à confirmer)", "LDLC ASVEL", "Le Mans Sarthe Basket"], [22, "vers le 13 mars (horaire à confirmer)", "Limoges CSP", "Chorale Roanne"], [22, "vers le 13 mars (horaire à confirmer)", "SIG Strasbourg", "Élan Béarnais"], [23, "vers le 20 mars (horaire à confirmer)", "Boulazac Basket", "SIG Strasbourg"], [23, "vers le 20 mars (horaire à confirmer)", "Nanterre 92", "JL Bourg"], [23, "vers le 20 mars (horaire à confirmer)", "Élan Chalon", "Cholet Basket"], [23, "vers le 20 mars (horaire à confirmer)", "JDA Dijon", "BCM Gravelines-Dunkerque"], [23, "vers le 20 mars (horaire à confirmer)", "Chorale Roanne", "Le Mans Sarthe Basket"], [23, "vers le 20 mars (horaire à confirmer)", "Saint-Quentin BB", "Limoges CSP"], [23, "vers le 20 mars (horaire à confirmer)", "Élan Béarnais", "LDLC ASVEL"], [23, "vers le 20 mars (horaire à confirmer)", "Paris Basketball", "SLUC Nancy"], [24, "vers le 27 mars (horaire à confirmer)", "Saint-Quentin BB", "Boulazac Basket"], [24, "vers le 27 mars (horaire à confirmer)", "JL Bourg", "Élan Béarnais"], [24, "vers le 27 mars (horaire à confirmer)", "Limoges CSP", "Élan Chalon"], [24, "vers le 27 mars (horaire à confirmer)", "LDLC ASVEL", "Cholet Basket"], [24, "vers le 27 mars (horaire à confirmer)", "Le Mans Sarthe Basket", "JDA Dijon"], [24, "vers le 27 mars (horaire à confirmer)", "BCM Gravelines-Dunkerque", "Nanterre 92"], [24, "vers le 27 mars (horaire à confirmer)", "SLUC Nancy", "Chorale Roanne"], [24, "vers le 27 mars (horaire à confirmer)", "SIG Strasbourg", "Paris Basketball"], [25, "vers le 3 avr. (horaire à confirmer)", "SLUC Nancy", "Boulazac Basket"], [25, "vers le 3 avr. (horaire à confirmer)", "Chorale Roanne", "JL Bourg"], [25, "vers le 3 avr. (horaire à confirmer)", "Élan Chalon", "Élan Béarnais"], [25, "vers le 3 avr. (horaire à confirmer)", "Cholet Basket", "Limoges CSP"], [25, "vers le 3 avr. (horaire à confirmer)", "JDA Dijon", "LDLC ASVEL"], [25, "vers le 3 avr. (horaire à confirmer)", "BCM Gravelines-Dunkerque", "SIG Strasbourg"], [25, "vers le 3 avr. (horaire à confirmer)", "Paris Basketball", "Le Mans Sarthe Basket"], [25, "vers le 3 avr. (horaire à confirmer)", "Nanterre 92", "Saint-Quentin BB"], [26, "vers le 10 avr. (horaire à confirmer)", "Boulazac Basket", "JDA Dijon"], [26, "vers le 10 avr. (horaire à confirmer)", "JL Bourg", "SLUC Nancy"], [26, "vers le 10 avr. (horaire à confirmer)", "Saint-Quentin BB", "Élan Chalon"], [26, "vers le 10 avr. (horaire à confirmer)", "Paris Basketball", "Cholet Basket"], [26, "vers le 10 avr. (horaire à confirmer)", "LDLC ASVEL", "BCM Gravelines-Dunkerque"], [26, "vers le 10 avr. (horaire à confirmer)", "Le Mans Sarthe Basket", "Nanterre 92"], [26, "vers le 10 avr. (horaire à confirmer)", "SIG Strasbourg", "Limoges CSP"], [26, "vers le 10 avr. (horaire à confirmer)", "Élan Béarnais", "Chorale Roanne"], [27, "vers le 17 avr. (horaire à confirmer)", "Nanterre 92", "Boulazac Basket"], [27, "vers le 17 avr. (horaire à confirmer)", "Élan Chalon", "JL Bourg"], [27, "vers le 17 avr. (horaire à confirmer)", "Cholet Basket", "Le Mans Sarthe Basket"], [27, "vers le 17 avr. (horaire à confirmer)", "JDA Dijon", "Saint-Quentin BB"], [27, "vers le 17 avr. (horaire à confirmer)", "BCM Gravelines-Dunkerque", "Paris Basketball"], [27, "vers le 17 avr. (horaire à confirmer)", "Limoges CSP", "Élan Béarnais"], [27, "vers le 17 avr. (horaire à confirmer)", "Chorale Roanne", "LDLC ASVEL"], [27, "vers le 17 avr. (horaire à confirmer)", "SLUC Nancy", "SIG Strasbourg"], [28, "vers le 27 avr. (horaire à confirmer)", "JL Bourg", "Boulazac Basket"], [28, "vers le 27 avr. (horaire à confirmer)", "Le Mans Sarthe Basket", "Élan Chalon"], [28, "vers le 27 avr. (horaire à confirmer)", "JDA Dijon", "Cholet Basket"], [28, "vers le 27 avr. (horaire à confirmer)", "Élan Béarnais", "BCM Gravelines-Dunkerque"], [28, "vers le 27 avr. (horaire à confirmer)", "LDLC ASVEL", "Limoges CSP"], [28, "vers le 27 avr. (horaire à confirmer)", "Saint-Quentin BB", "SLUC Nancy"], [28, "vers le 27 avr. (horaire à confirmer)", "SIG Strasbourg", "Nanterre 92"], [28, "vers le 27 avr. (horaire à confirmer)", "Paris Basketball", "Chorale Roanne"], [29, "vers le 1er mai (horaire à confirmer)", "Boulazac Basket", "Élan Béarnais"], [29, "vers le 1er mai (horaire à confirmer)", "JL Bourg", "Paris Basketball"], [29, "vers le 1er mai (horaire à confirmer)", "Élan Chalon", "Chorale Roanne"], [29, "vers le 1er mai (horaire à confirmer)", "Cholet Basket", "SIG Strasbourg"], [29, "vers le 1er mai (horaire à confirmer)", "Nanterre 92", "JDA Dijon"], [29, "vers le 1er mai (horaire à confirmer)", "BCM Gravelines-Dunkerque", "Saint-Quentin BB"], [29, "vers le 1er mai (horaire à confirmer)", "Limoges CSP", "Le Mans Sarthe Basket"], [29, "vers le 1er mai (horaire à confirmer)", "SLUC Nancy", "LDLC ASVEL"], [30, "vers le 9 mai (horaire à confirmer)", "Boulazac Basket", "Élan Chalon"], [30, "vers le 9 mai (horaire à confirmer)", "Limoges CSP", "JL Bourg"], [30, "vers le 9 mai (horaire à confirmer)", "Élan Béarnais", "Cholet Basket"], [30, "vers le 9 mai (horaire à confirmer)", "SIG Strasbourg", "JDA Dijon"], [30, "vers le 9 mai (horaire à confirmer)", "Chorale Roanne", "BCM Gravelines-Dunkerque"], [30, "vers le 9 mai (horaire à confirmer)", "Le Mans Sarthe Basket", "SLUC Nancy"], [30, "vers le 9 mai (horaire à confirmer)", "LDLC ASVEL", "Saint-Quentin BB"], [30, "vers le 9 mai (horaire à confirmer)", "Paris Basketball", "Nanterre 92"]];
const CLUBS = {
 "Paris Basketball": {
  "coach": "Maxime Lefèvre",
  "salle": "Arena Porte de la Chapelle",
  "fond": 2018,
  "cap": "non trouvé",
  "roster": [
   "Nadir Hifi",
   "Frank Ntilikina",
   "Rodrigue Beaubois",
   "Terry Tarpey",
   "T. J. Warren",
   "Tyson Etienne",
   "Mouhamed Faye",
   "Jared Rhoden",
   "Alize Johnson",
   "Mãozinha Pereira",
   "Sebastián Herrera",
   "Allan Dokossi",
   "Léopold Cavalière",
   "Daulton Hommes"
  ],
  "rlabel": "2026-2027",
  "owner": "David Kahn, Eric Schwartz et Omar Sy",
  "rank": 1
 },
 "Le Mans Sarthe Basket": {
  "coach": "Guillaume Vizade",
  "salle": "Antarès",
  "fond": 1939,
  "cap": "non trouvé",
  "roster": [
   "Tyler Beracou",
   "Bastien Grasshoff",
   "Travante Williams",
   "David Simonovic",
   "Shannon Bogues",
   "Johnny Berhanemeskel",
   "Léopold Delaunay",
   "Ugo Doumbia Niang",
   "Trevor Hudgins",
   "Wilfried Yeguete",
   "Jonathan Jeanne",
   "Lucas Dufeal",
   "David DiLeo",
   "TaShawn Thomas",
   "Swann Penda",
   "Hugo Nguyen"
  ],
  "rlabel": "2025-2026 (ancien effectif)",
  "owner": "Non communiqué : société d'économie mixte locale (président : Christophe Le Bouille)",
  "rank": 2
 },
 "LDLC ASVEL": {
  "coach": "Tony Parker",
  "salle": "Astroballe et LDLC Arena",
  "fond": 1948,
  "cap": "non trouvé",
  "roster": [
   "Edwin Jackson",
   "Myles Cale",
   "Jae Crowder",
   "Both Gach",
   "David Lighty",
   "Hugo Besson",
   "Tremont Waters",
   "TyTy Washington",
   "Marc-Owen Fodzo Dada",
   "Patrick Mills",
   "Bodian Massa",
   "Mathis Dossou-Yovo",
   "Nate Sestina",
   "Joel Bolomboy",
   "Yves Pons"
  ],
  "rlabel": "2026-2027",
  "owner": "Tony Parker (OL Groupe est aussi actionnaire)",
  "rank": 4
 },
 "Nanterre 92": {
  "coach": "Julien Mahé",
  "salle": "Palais des sports Maurice-Thorez",
  "fond": 1927,
  "cap": "Benjamin Sene",
  "roster": [
   "Benjamin Sene",
   "Yanis Mbuy",
   "Xavier Castañeda",
   "Len Schoormann",
   "Paul Lacombe",
   "Lucas Dussoulier",
   "Donta Scott",
   "Hugo Yimga-Moukouri",
   "Devin McGlockton",
   "J'Wan Roberts",
   "Mitchell Saxen"
  ],
  "rlabel": "effectif actuel (année non indiquée)",
  "owner": "Non trouvé",
  "rank": 3
 },
 "JDA Dijon": {
  "coach": "Vincent Dumestre",
  "salle": "Palais des sports Jean-Michel-Geoffroy",
  "fond": 1880,
  "cap": "non trouvé",
  "roster": [
   "Justin Bibbins",
   "David Holston",
   "Emrys Dadeke",
   "Silas Melson",
   "Tom Audry",
   "Kevion Taylor",
   "Elwin Ndjock",
   "Williams Narace",
   "Kregor Hermet",
   "Shevon Thompson",
   "Quentin Losser",
   "Karl Zamatta"
  ],
  "rlabel": "2026-2027",
  "owner": "Non communiqué (président : Thierry Degorce)",
  "rank": 5
 },
 "Chorale Roanne": {
  "coach": "Terence Parker",
  "salle": "Halle André-Vacheresse",
  "fond": 1937,
  "cap": "non trouvé",
  "roster": [],
  "rlabel": "",
  "owner": "Non communiqué (président : Emmanuel Brochot)",
  "rank": 6
 },
 "SIG Strasbourg": {
  "coach": "Jānis Gailītis",
  "salle": "Rhenus Sport",
  "fond": 1929,
  "cap": "non trouvé",
  "roster": [
   "Nelly Jr. Joseph",
   "Marcus Keene",
   "Mike Jr. Davis",
   "William Pfister",
   "Abdoulaye N'doye",
   "Ben Gregg",
   "Jahel Trèfle",
   "Neftali Difuidi",
   "Foussyeni Traoré",
   "Gabe Brown"
  ],
  "rlabel": "effectif actuel (année non indiquée, à vérifier)",
  "owner": "Principaux actionnaires : Matt Pokora et 1DoTech (président : Jérôme Rosenstiehl)",
  "rank": 7
 },
 "Cholet Basket": {
  "coach": "Fabrice Lefrançois",
  "salle": "La Meilleraie",
  "fond": 1975,
  "cap": "Miralem Halilović",
  "roster": [
   "Malcolm Cazalon",
   "Amadou Fall",
   "JeQuan Lewis",
   "Noah Locke",
   "Digué Diawara",
   "Miralem Halilović",
   "Lynn Kidd",
   "Tony Snell",
   "Sitraka Raharimanantoanina",
   "Jarrod West",
   "Messi Yangala",
   "Aaron Towo-Nansi",
   "Mohamed Diarra"
  ],
  "rlabel": "2026-2027",
  "owner": "Non communiqué (président : Jérôme Mérignac)",
  "rank": 8
 },
 "Élan Chalon": {
  "coach": "Elric Delord",
  "salle": "Le Colisée",
  "fond": 1955,
  "cap": "non trouvé",
  "roster": [
   "Clarence Nadolny",
   "Jeremiah Hill",
   "Klark Riethauser",
   "Mathéo Leray",
   "Yanis Tonnellier",
   "Grant Golden",
   "Aher Uguak",
   "Jeriah Horne",
   "Damian Dunn",
   "Carl Ponsar",
   "Noa Kouakou-Heugue"
  ],
  "rlabel": "effectif actuel (année non indiquée)",
  "owner": "Non communiqué : société d'économie mixte (collectivités locales)",
  "rank": 9
 },
 "SLUC Nancy": {
  "coach": "Sylvain Lautié",
  "salle": "Palais des sports Jean-Weille",
  "fond": 1967,
  "cap": "non trouvé",
  "roster": [
   "Carlos Marshall Jr",
   "Michael Weathers",
   "Marcus Hammond",
   "Brice Eyaga Bidias",
   "Isaiah Cozart"
  ],
  "rlabel": "2026-2027 (liste probablement incomplète)",
  "owner": "Non communiqué (président : Aurélien Fortier)",
  "rank": 10
 },
 "Boulazac Basket": {
  "coach": "Alexandre Ménard",
  "salle": "Le Palio",
  "fond": 1992,
  "cap": "Thomas Ville",
  "roster": [
   "Cyrille Eliezer-Vanerot",
   "Essomé Miyem",
   "Antoine Eito",
   "Thomas Ville",
   "Joshua Uduje",
   "Obinna Anochili-Killen",
   "Patrick Beverley",
   "JT Shumate",
   "Aaron Estrada",
   "Godwin Omenaka",
   "Matthew-Alexander Moncrieffe",
   "Ismaël Cissé",
   "Yanis Pierrot",
   "Bastien Courant",
   "Nathan Hyppolite",
   "Hugo Lasalvary"
  ],
  "rlabel": "2026-2027",
  "owner": "Non communiqué (président : Laurent Serres)",
  "rank": 11
 },
 "JL Bourg": {
  "coach": "Frédéric Fauthoux",
  "salle": "Ekinox",
  "fond": 1910,
  "cap": "non trouvé",
  "roster": [],
  "rlabel": "",
  "owner": "Non communiqué (président : Julien Desbottes)",
  "rank": 12
 },
 "Saint-Quentin BB": {
  "coach": "Raphaël Pascual",
  "salle": "Palais des sports Pierre Ratte",
  "fond": 1973,
  "cap": "Karvel Anderson (à vérifier)",
  "roster": [
   "Jean-Philippe Dally",
   "Alexandre Gavrilovic",
   "Shekinah Munanga",
   "Karvel Anderson",
   "Paul Rigot",
   "Ousman Krubally",
   "Erick Neal",
   "Taevion Kinsey",
   "Matthew Cleveland",
   "Axel Toupane",
   "Romain Berthelin",
   "Aurèle Brena-Chemille",
   "Deh-Dimitri Azema",
   "Salah Koné"
  ],
  "rlabel": "2026-2027 (liste peut-être incomplète)",
  "owner": "Non communiqué (président à vérifier : Thomas Carlier)",
  "rank": 16
 },
 "Élan Béarnais": {
  "coach": "Mickaël Hay",
  "salle": "Palais des sports de Pau",
  "fond": 1931,
  "cap": "Bastien Pinault (saison 2025-2026)",
  "roster": [
   "Thomas Cornely",
   "Fabio Milanese",
   "Drew Thelwell",
   "Bastien Pinault",
   "Seydou Ndiaye",
   "François Wibaut",
   "Teddy Riskwait",
   "Marvin Clark",
   "Josh Mballa",
   "Jonathan MKamba",
   "Bryce Nze",
   "Sitraka Raharimanantoanina"
  ],
  "rlabel": "2025-2026 (ancien effectif)",
  "owner": "Guillaume Berbinau, aussi président (actionnaire majoritaire depuis 2023, à vérifier)",
  "rank": 13
 },
 "BCM Gravelines-Dunkerque": {
  "coach": "Jean-Christophe Prat",
  "salle": "non précisée (Sportica détruite en 2023)",
  "fond": 1984,
  "cap": "non trouvé",
  "roster": [
   "Mikael Hopkins",
   "Jaren Lewis",
   "RJ Nembhard",
   "Vafessa Fofana",
   "Jacob Gilyard",
   "Louka Letailleur",
   "Hassan Martin",
   "Jahel Trefle",
   "Soren Bracq",
   "Aubrey Dawkins",
   "Neal Quinn",
   "Moussa Boune",
   "Sohan Boungo",
   "Tanguy Peyre",
   "César Thenawha Nougha",
   "L.J. Thorpe"
  ],
  "rlabel": "mis à jour le 3 novembre 2026",
  "owner": "Non communiqué (président : Christian Devos)",
  "rank": 14
 },
 "Limoges CSP": {
  "coach": "Éric Girard",
  "salle": "Palais des sports de Beaublanc",
  "fond": 1929,
  "cap": "non trouvé",
  "roster": [],
  "rlabel": "",
  "owner": "Lionel Peluhet (président : Xavier Bonnafy)",
  "rank": 15
 }
};
const LOGOS = {"Paris Basketball": "paris.svg", "Le Mans Sarthe Basket": "lemans.svg", "Nanterre 92": "nanterre.svg", "LDLC ASVEL": "asvel.svg", "JDA Dijon": "dijon.svg", "Chorale Roanne": "roanne.svg", "SIG Strasbourg": "strasbourg.svg", "Cholet Basket": "cholet.svg", "Élan Chalon": "chalon.svg", "SLUC Nancy": "nancy.svg", "Boulazac Basket": "boulazac.svg", "JL Bourg": "bourg.svg", "Saint-Quentin BB": "saintquentin.svg", "Élan Béarnais": "pau.svg", "BCM Gravelines-Dunkerque": "gravelines.svg", "Limoges CSP": "limoges.png"};
const SITES = {"Paris Basketball": "https://parisbasketball.com/", "Le Mans Sarthe Basket": "https://www.msb.fr/", "Nanterre 92": "https://www.nanterre92.com/", "LDLC ASVEL": "https://ldlcasvel.com/", "JDA Dijon": "https://www.jdadijon.com/", "Chorale Roanne": "https://www.chorale-roanne.com/", "SIG Strasbourg": "https://sigstrasbourg.fr/", "Cholet Basket": "https://www.cholet-basket.com/", "Élan Chalon": "http://www.elanchalon.com/", "SLUC Nancy": "http://www.sluc-basket.org/", "Boulazac Basket": "https://www.boulazacbasketball.com/", "JL Bourg": "https://www.jlbourg-basket.com/", "Saint-Quentin BB": "https://sqbb.fr/", "Élan Béarnais": "https://www.elan-bearnais.fr/", "BCM Gravelines-Dunkerque": "https://www.bcmbasket.com/", "Limoges CSP": "https://www.limogescsp.com/"};
const JOUEURS = {"BCM Gravelines-Dunkerque": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Jacob Gilyard", "Meneur", "7"], ["Jaren Lewis", "Ailier / Ailier fort", "1"], ["Vafessa Fofana", "Ailier / Ailier fort", "12"], ["Aubrey Dawkins", "Arrière / Ailier", "24"], ["R.J. Nembhard", "Meneur / Arrière", "2"], ["Jahel Trefle", "Ailier fort / Pivot", "21"], ["Soren Bracq", "Meneur / Arrière", "22"], ["Mikael Hopkins", "Ailier fort / Pivot", "00"], ["Louka Letailleur", "Ailier / Ailier fort", "10"], ["L.J. Thorpe", "Meneur / Arrière", "77"], ["Neal Quinn", "Pivot", "32"], ["Moussa Boune", "Arrière", "40"], ["Tanguy Peyre", "Ailier / Ailier fort", "42"], ["Hassan Martin", "Pivot", "11"], ["Sohan Boungo", "Meneur / Arrière", "41"], ["César Thenawha Nougha", "Ailier fort / Pivot", "43"]]}, "SIG Strasbourg": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Jaylen Hands", "Meneur / Arrière", "50"], ["Clifford Omoruyi", "Pivot", "7"], ["Abdoulaye Ndoye", "Meneur / Arrière", "11"], ["Neftali Difuidi", "Arrière / Ailier", "6"], ["Justin McKoy", "Meneur", "00"], ["Maxence Lemoine", "Meneur / Arrière", "2"], ["Ben Gregg", "Ailier fort", "12"], ["Samuel Alajiki", "Pivot", "64"], ["Tymu Chenery", "Arrière / Ailier", "1"], ["William Pfister", "Ailier fort / Pivot", "5"], ["Jake Forrester", "Ailier fort / Pivot", "10"], ["Bruno Cingala-Mata", "Pivot", "16"], ["Miguell Nguidjol", "Arrière / Ailier", "4"], ["Boubacar-Sidy Traore", "Meneur", "15"], ["Tom Heidet", "Ailier fort", "23"], ["Yenge Diangitukwa", "Meneur", "0"], ["Ylan Lanza", "Ailier fort", "00"]]}, "Élan Béarnais": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Gregor Hrovat", "Ailier", "15"], ["Michael Flowers", "Meneur / Arrière", "12"], ["Joshua Mballa", "Ailier fort / Pivot", "6"], ["Thomas Cornely", "Meneur / Arrière", "45"], ["Fabio Milanese", "Meneur / Arrière", "4"], ["Justin Briggs", "Ailier fort / Pivot", "25"], ["Bastien Pinault", "Arrière", "9"], ["Jayvon Maughmer", "Arrière / Ailier", "32"], ["Ben Middlebrooks", "Ailier fort / Pivot", "10"], ["Gide Noel", "Ailier fort", "7"], ["Juwan Gary", "Ailier", "0"], ["Heyrold Nathan Assira Engoute", "Ailier", "24"]]}, "Limoges CSP": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Andrew Albicy", "Meneur", "6"], ["Hugo Invernizzi", "Ailier fort", "14"], ["Nicolas Lang", "Ailier", "15"], ["Mamadou Guisse", "Ailier", "32"], ["Louis Labeyrie", "Ailier fort / Pivot", "13"], ["D.J. Horne", "Meneur / Arrière", "0"], ["Gavin Ware", "Ailier fort / Pivot", "20"], ["Tai Webster", "Meneur / Arrière", "9"], ["Chris-Ebou Ndow", "Ailier", "25"], ["Leon Stergar", "Arrière", "37"], ["Jean-Fabrice Dossou", "Pivot", "27"], ["Yael Masdieu-Reynaert", "Meneur / Arrière", "87"], ["Noam Masdieu-Reynaert", "Meneur / Arrière", "73"], ["Sidy Sene", "Pivot", "44"], ["Clément Dubos", "Arrière / Ailier", "29"], ["Chris Egwuatu", "Ailier fort / Pivot", "90"]]}, "Saint-Quentin BB": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Erick Neal", "Meneur", "1"], ["Karvel Anderson", "Arrière", "3"], ["Ousman Krubally", "Ailier fort / Pivot", "5"], ["Axel Toupane", "Ailier", "33"], ["Jean-Philippe Dally", "Ailier fort", "77"], ["Taevion Kinsey", "Meneur / Arrière", "24"], ["Matthew Cleveland", "Ailier", "77"], ["Shekinah Munanga", "Ailier fort / Pivot", "00"], ["Alexandre Gavrilovic", "Pivot", "31"], ["Paul Rigot", "Ailier / Ailier fort", "30"], ["Aurèle Brena-Chemille", "Meneur", "44"], ["Deh-Dimitri Azema", "Ailier fort", "00"], ["Romain Berthelin", "Meneur", "18"], ["Charles Kracher", "Arrière / Ailier", "6"], ["Salah Kone", "Meneur", "30"], ["Thimothé Crusol", "Meneur", "6"], ["Noa Mani", "Meneur", "4"]]}, "SLUC Nancy": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Stéphane Gombauld", "Pivot", "13"], ["Mohammad Amini", "Arrière / Ailier", "6"], ["Kevin Marsillon-Noleo", "Ailier / Ailier fort", "8"], ["Carlos Marshall Jr", "Arrière / Ailier", "2"], ["Micheal Weathers", "Meneur / Arrière", "20"], ["Enzo Goudou-Sinha", "Meneur / Arrière", "10"], ["Isaiah Cozart", "Pivot", "50"], ["Marcus Hammond", "Meneur / Arrière", "0"], ["Brice Eyaga", "Ailier fort", "26"], ["Kany N'Kouka", "Pivot", "14"], ["Erwan Ntsantso Djoni", "Ailier / Ailier fort", "17"], ["Axel Villain", "Ailier / Ailier fort", "21"], ["Théo Chaney", "Meneur / Arrière", "97"], ["Abdoul Ba", "Pivot", "96"]]}, "JL Bourg": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Assemian Moulare", "Meneur / Arrière", "3"], ["Trey Woodbury", "Meneur / Arrière", "22"], ["Tyger Campbell", "Meneur", "10"], ["Lionel Gaudoux", "Ailier fort / Pivot", "13"], ["Nathan Soliman", "Ailier / Ailier fort", "14"], ["Johnny Berhanemeskel", "Arrière", "9"], ["Adrian Nelson", "Ailier fort", "4"], ["Antony Labanca", "Arrière", "8"], ["Keith Jordan", "Ailier", "2"], ["Hugo Robineau", "Meneur / Arrière", "87"], ["Tyson Walker", "Meneur", "12"], ["Tyrese Samuel", "Pivot", "5"], ["Kadin Shedrick", "Pivot", "21"], ["Leni Monnet", "Arrière", "55"], ["Morgan Selebangue", "Meneur", "23"], ["Oumar Ba", "Pivot", "0"]]}, "Élan Chalon": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Jeremiah Hill", "Meneur", "8"], ["Matheo Leray", "Meneur", "20"], ["Aher Uguak", "Ailier", "3"], ["Carl Ponsar", "Ailier fort", "42"], ["Grant Golden", "Pivot", "33"], ["Noa Kouakou-Heugue", "Ailier fort / Pivot", "00"], ["Jacob Grandison", "Arrière / Ailier", "21"], ["Damian Dunn", "Arrière", "7"], ["Jeriah Horne", "Ailier / Ailier fort", "41"], ["Clarence Nadolny", "Meneur / Arrière", "1"], ["Yanis Tonnellier", "Ailier fort / Pivot", "22"], ["Riley Zizi", "Meneur", "2"], ["Théo Guedegbe", "Ailier", "00"], ["Klark Riethauser", "Ailier", "10"], ["Jelani Kante", "Arrière / Ailier", "0"], ["Sohann Mendy", "Pivot", "14"], ["Antoine Darsonville", "Pivot", "6"]]}, "Nanterre 92": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Donta Scott", "Ailier / Ailier fort", "24"], ["Len Schoormann", "Arrière", "0"], ["Xavier Castaneda", "Meneur / Arrière", "13"], ["Hugo Yimga-Moukouri", "Ailier", "1"], ["Mitchell Saxen", "Pivot", "11"], ["Benjamin Sene", "Meneur / Arrière", "8"], ["Devin McGlockton", "Ailier fort / Pivot", "99"], ["J'Wan Roberts", "Ailier fort / Pivot", "3"], ["Lucas Dussoulier", "Ailier / Ailier fort", "22"], ["Paul Lacombe", "Arrière / Ailier", "6"], ["Jim Samanos", "Pivot", "4"], ["Jeremy Gohier", "Pivot", "34"], ["Yanis Mbuy Kabuaya-Diondo", "Arrière", "7"], ["Mehdi Chaouad", "Ailier fort / Pivot", "55"]]}, "JDA Dijon": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Silas Melson", "Arrière", "2"], ["Justin Bibbins", "Meneur", "1"], ["Kregor Hermet", "Ailier fort / Pivot", "13"], ["Kevion Taylor", "Ailier", "24"], ["Shevon Thompson", "Pivot", "21"], ["Williams Narace", "Ailier / Ailier fort", "44"], ["Elwin Ndjock", "Ailier", "19"], ["David Holston", "Meneur", "11"], ["Quentin Losser", "Ailier fort / Pivot", "22"], ["Tom Audry", "Ailier", "9"], ["Emrys Dadeke", "Meneur", "13"], ["Karl Chris Zamatta", "Ailier fort", "14"]]}, "Boulazac Basket": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Antoine Eito", "Meneur / Arrière", "8"], ["Patrick Beverley", "Meneur / Arrière", "21"], ["Joshua Uduje", "Ailier", "9"], ["Essome Miyem", "Pivot", "13"], ["J.T. Shumate", "Ailier / Ailier fort", "32"], ["Aaron Estrada", "Arrière", "1"], ["Thomas Ville", "Meneur / Arrière", "25"], ["Cyrille Eliezer-Vanerot", "Ailier fort", "7"], ["Obinna Anochili-Killen", "Ailier fort / Pivot", "2"], ["Shannon Bogues", "Arrière", "11"], ["Godwin Omenaka", "Pivot", "23"], ["Matthew-Alexander Moncrieffe", "Pivot", "12"], ["Yanis Pierrot", "Meneur", "4"], ["Bastien Courant", "Pivot", "10"], ["Hugo Lasalvary", "Meneur / Arrière", "87"]]}, "Chorale Roanne": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Aaron Levarity", "Ailier fort", "16"], ["Darius Johnson", "Meneur", "3"], ["Dylan Affo Mama", "Ailier", "5"], ["Travante Williams", "Arrière / Ailier", "4"], ["Derek Needham", "Meneur / Arrière", "15"], ["Shabazz Napier", "Meneur", "11"], ["Antoine Diot", "Meneur / Arrière", "8"], ["Harvey Gauthier", "Meneur", "2"], ["Maxime Roos", "Ailier fort", "7"], ["Adrien Moerman", "Ailier fort / Pivot", "18"], ["Filip Stanic", "Pivot", "65"], ["Yvann Mbaya", "Pivot", "20"], ["Jahvon Blair", "Arrière", "0"], ["Anthony Bria", "Ailier", "42"], ["Emeric Yomi", "Ailier fort / Pivot", "42"], ["Ludjan Monrazel", "Ailier fort", "42"], ["Darius Hannah", "Ailier fort / Pivot", "35"]]}, "LDLC ASVEL": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Jae Crowder", "Ailier", "99"], ["TyTy Washington", "Meneur", "3"], ["Joel Bolomboy", "Ailier fort / Pivot", "21"], ["Both Tut Gach", "Ailier", "14"], ["Patty Mills", "Meneur", "8"], ["Hugo Besson", "Meneur / Arrière", "25"], ["Mathis Dossou-Yovo", "Pivot", "12"], ["Tremont Waters", "Meneur", "51"], ["Juhann Begarin", "Arrière / Ailier", "97"], ["Marc-Owen Fodzo Dada", "Meneur / Arrière", "1"], ["Nate Sestina", "Ailier / Ailier fort", "77"], ["Yves Pons", "Ailier / Ailier fort", "35"], ["Myles Cale", "Ailier", "0"], ["Bodian Massa", "Pivot", "10"], ["Edwin Jackson", "Arrière", "11"], ["Yohan Bassoumba", "Ailier fort", "93"], ["David Lighty", "Ailier / Ailier fort", "23"], ["Lorenz Sanz", "Meneur", "0"], ["Arthur Gruszka", "Ailier", "11"], ["Appolinaire Loussavouvou", "Arrière", "2"], ["Chérif Ndiaye", "Arrière / Ailier", "7"], ["Noha Sylves", "Pivot", "8"], ["Devon Agot Fortes", "Meneur", "60"], ["Benjamin Ruol", "Arrière", "4"], ["Stanley Risal", "Ailier fort", "13"]]}, "Le Mans Sarthe Basket": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Carlos Stewart", "Meneur / Arrière", "0"], ["Melvin Ajinca", "Ailier", "8"], ["Moses Wood", "Ailier / Ailier fort", "23"], ["Lucas Dufeal", "Ailier fort / Pivot", "32"], ["Leopold Delaunay", "Arrière / Ailier", "9"], ["TaShawn Thomas", "Ailier fort / Pivot", "35"], ["Bastien Grasshoff", "Meneur / Arrière", "1"], ["Jordan King", "Meneur / Arrière", "2"], ["Ugo Doumbia Niang", "Arrière / Ailier", "10"], ["Wilfried Yeguete", "Pivot", "15"], ["Swann Penda", "Ailier / Ailier fort", "93"], ["Nathan Kuta", "Pivot", "77"], ["Madiba Diaby-Cisse", "Ailier / Ailier fort", "88"], ["Tyler Beracou", "Pivot", "26"], ["Afény Cognet", "Meneur", "3"]]}, "Cholet Basket": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Mohamed Diarra", "Ailier fort / Pivot", "93"], ["Aaron Towo-Nansi", "Meneur", "79"], ["Jarrod West", "Meneur", "23"], ["Noah Locke", "Arrière", "5"], ["Digué Diawara", "Ailier / Ailier fort", "6"], ["Malcolm Cazalon", "Arrière / Ailier", "0"], ["Miralem Halilovic", "Pivot", "7"], ["Lynn Kidd", "Pivot", "18"], ["Tony Snell", "Ailier / Ailier fort", "21"], ["Johnathan Williams", "Pivot", "13"], ["JeQuan Lewis", "Meneur", "3"], ["Sitraka Raharimanantoanina", "Ailier fort / Pivot", "22"], ["Amadou Fall", "Meneur / Arrière", "2"], ["Messi Yangala", "Ailier fort", "55"]]}, "Paris Basketball": {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": [["Nadir Hifi", "Meneur / Arrière", "2"], ["Tyson Etienne", "Arrière / Ailier", "9"], ["Léopold Cavaliere", "Arrière", "4"], ["Jeremy Morgan", "Arrière / Ailier", "20"], ["Joël Ayayi", "Arrière", "11"], ["Jared Rhoden", "Arrière / Ailier", "8"], ["Terry Tarpey", "Arrière", "3"], ["Daulton Hommes", "Arrière / Ailier", "34"], ["Allan Dokossi", "Pivot", "13"], ["Rodrigue Beaubois", "Meneur / Arrière", "10"], ["Sebastian Herrera", "Arrière", "7"], ["Mouhamed Faye", "Pivot", "15"], ["Frank Ntilikina", "Meneur / Arrière", "5"], ["Alize Johnson", "Ailier / Ailier fort", "24"], ["Joao Maozinha", "Meneur", "45"], ["Nobel Boungou Colo", "Ailier", "16"], ["Myles Barry", "Meneur", "15"], ["Riguene Kuka Malema", "Pivot", "12"], ["Melvine Mbamen", "Pivot", "16"]]}};
const COULEURS = {"Paris Basketball": "#0050ff", "Le Mans Sarthe Basket": "#ff341d", "Nanterre 92": "#257e3a", "LDLC ASVEL": "#111111", "JDA Dijon": "#1d2749", "Chorale Roanne": "#f15b1b", "SIG Strasbourg": "#e3263c", "Cholet Basket": "#d71a20", "Élan Chalon": "#df001b", "SLUC Nancy": "#dd0b19", "Boulazac Basket": "#02888e", "JL Bourg": "#ed1d3b", "Saint-Quentin BB": "#00428c", "Élan Béarnais": "#1c9984", "BCM Gravelines-Dunkerque": "#f66602", "Limoges CSP": "#0a7d3c"};
const COACHS = [["Maxime Lefèvre", "Paris Basketball", "photos/maximelefevre.jpg"], ["Guillaume Vizade", "Le Mans Sarthe Basket", null], ["Julien Mahé", "Nanterre 92", "photos/julienmahe.jpg"], ["Tony Parker", "LDLC ASVEL", "photos/tonyparker.jpg"], ["Vincent Dumestre", "JDA Dijon", null], ["Terence Parker", "Chorale Roanne", "photos/terenceparker.jpg"], ["Jānis Gailītis", "SIG Strasbourg", "photos/janisgailitis.jpg"], ["Fabrice Lefrançois", "Cholet Basket", "photos/fabricelefrancois.jpg"], ["Elric Delord", "Élan Chalon", "photos/elricdelord.jpg"], ["Sylvain Lautié", "SLUC Nancy", null], ["Alexandre Ménard", "Boulazac Basket", null], ["Frédéric Fauthoux", "JL Bourg", "photos/fredericfauthoux.jpg"], ["Raphaël Pascual", "Saint-Quentin BB", null], ["Mickaël Hay", "Élan Béarnais", null], ["Jean-Christophe Prat", "BCM Gravelines-Dunkerque", "photos/jeanchristopheprat.jpg"], ["Éric Girard", "Limoges CSP", "photos/ericgirard.jpg"]];
const COACH_INFO = {"Maxime Lefèvre": {"titre": "Maxime Lefèvre", "texte": "Maxime Lefèvre, né le 9 mai 1987 à Mont-Saint-Martin (Meurthe-et-Moselle) en France, est un entraîneur français de basket-ball."}, "Guillaume Vizade": {"titre": "Guillaume Vizade", "texte": "Guillaume Vizade, né le 4 décembre 1982 à Yronde-et-Buron, est un entraîneur français de basket-ball."}, "Julien Mahé": {"titre": "Julien Mahé", "texte": "Julien Mahé, né le 23 avril 1983, à Carhaix-Plouguer, en France, est un entraîneur français de basket-ball."}, "Tony Parker": {"titre": "Tony Parker", "texte": "Tony Parker surnommé TP, né le 17 mai 1982 à Bruges (Belgique), est un joueur international et dirigeant de basket-ball franco-américain. Il a évolué au poste de meneur jusqu'à la fin de sa carrière professionnelle en 2019. Il est, par ses statistiques et son palmarès, considéré comme le meilleur basketteur français de tous les temps. Tony Parker évolue ensuite comme entraîneur.\nFormé au Centre fédéral, Tony Parker commence sa carrière au Paris Basket Racing en 1999. Il est drafté en 28e position en 2001 par l'équipe des Spurs de San Antonio avec laquelle il reste dix-sept saisons, jusqu'en 2018. Il remporte quatre titres de champion NBA avec les Spurs (2003, 2005, 2007 et 2014), formant avec..."}, "Vincent Dumestre": {"titre": "Vincent Dumestre (basket-ball)", "texte": "Vincent Dumestre, né le 15 août 1988 à Tarbes, dans les Hautes-Pyrénées, est un entraîneur français de basket-ball."}, "Laurent Legname": {"titre": "Laurent Legname", "texte": "Laurent Legname, né le 13 août 1977 à Hyères, est un entraîneur de basket-ball."}, "Terence Parker": {"titre": "Terence Parker", "texte": "Terence Jonathan « TJ » Parker, né le 16 mai 1984 à Valenciennes (France), est un joueur et entraîneur français de basket-ball. Il mesure 1,86 m et joue au poste d'arrière. De 2020 à 2023, entraîne l'ASVEL Lyon-Villeurbanne, club détenu par son frère Tony Parker."}, "Jānis Gailītis": {"titre": "Jānis Gailītis", "texte": "Jānis Gailītis, né le 23 avril 1985 à Riga, en RSS de Lettonie, est un ancien joueur letton de basket-ball, évoluant au poste de meneur, devenu entraîneur."}, "Fabrice Lefrançois": {"titre": "Fabrice Lefrançois", "texte": "Fabrice Lefrançois (né le 16 mars 1983 à Vitry-sur-Seine) est un entraîneur français de basket-ball."}, "Elric Delord": {"titre": "Elric Delord", "texte": "Elric Delord, né le 17 février 1982 à Périgueux en France, est un entraîneur français de basket-ball.\nEntraîneur assistant de l'ASVEL de 2013 à 2019, il est champion de France en 2016 et 2019 et vainqueur de la Coupe de France en 2019.\nIl devient à l'intersaison 2019 entraîneur adjoint du Mans Sarthe Basket ; après l'éviction de Dounia Issa, il assure l'intérim avant d'être confirmé comme entraîneur principal le 17 décembre 2019.\nMalgré son annonce de vouloir faire une pause dans sa carrière d'entraîneur à l'issue de la saison 2023-2024 (remplacé par Guillaume Vizade), il est nommé entraîneur de l'Élan sportif chalonnais, en première division, le 2 décembre 2024. Son nouveau contrat court jusqu..."}, "Sylvain Lautié": {"titre": "Sylvain Lautié", "texte": "Sylvain Lautié, né le 11 juin 1968 à Saint-Cloud, est un entraîneur français de basket-ball."}, "Alexandre Ménard": {"titre": "Alexandre Ménard", "texte": "Alexandre Ménard, né le 21 juillet 1976, à Cholet, en France, est un entraîneur français de basket-ball."}, "Frédéric Fauthoux": {"titre": "Frédéric Fauthoux", "texte": "Frédéric Fauthoux est un entraîneur et joueur français de basket-ball né le 6 décembre 1972 à Saint-Sever (Landes). Il jouait au poste de meneur et mesure 1,80 m. Avec l'équipe de France, il est médaillé de bronze au Championnat d'Europe 2005.\nSa fille Marine Fauthoux, est une joueuse internationale française de basket-ball évoluant au poste de meneuse.\nFauthoux est une figure de légende de l'Élan béarnais."}, "Mickaël Hay": {"titre": "Mickaël Hay", "texte": "Mickaël Hay, né le 27 septembre 1974 à Bressuire, est un joueur professionnel puis entraîneur de basket-ball."}, "Jean-Christophe Prat": {"titre": "Jean-Christophe Prat", "texte": "Jean-Christophe Prat, né le 27 février 1972 à Paris, est un entraîneur français de basket-ball."}, "Éric Girard": {"titre": "Éric Girard (basket-ball)", "texte": "Éric Girard (né le 7 juillet 1964 à Cholet) est un entraîneur français de basket-ball."}};
const STATUTS = {};
const BILLETTERIE = {"Paris Basketball": "https://billetterie.parisbasketball.com/fr/calendrier", "Le Mans Sarthe Basket": "https://billetterie.msb.fr/fr", "Nanterre 92": "https://billetterie.nanterre92.com/fr", "LDLC ASVEL": "https://web.digitick.com/ext/billetterie5/?site=asvel", "JDA Dijon": "https://billetterie-basket.jdadijon.com/fr", "Chorale Roanne": "https://chorale-roanne.billetterie-club.fr/home", "SIG Strasbourg": "https://sigstrasbourg.fr/billetterie", "Cholet Basket": "https://www.cholet-basket.com/billetterie-acces", "Élan Chalon": "https://tickets.elanchalon.com/fr", "SLUC Nancy": "https://billetterie.sluc-basket.fr/fr", "Boulazac Basket": "https://www.boulazac-basket-dordogne.com/", "JL Bourg": "https://jlbourg-basket.billetterie-club.fr/home", "Saint-Quentin BB": "https://sqbb.billetterie-club.fr/", "Élan Béarnais": "https://web.digitick.com/index-css5-elanbearnais2-pg1.html", "BCM Gravelines-Dunkerque": "https://billetterie.bcmbasket.com/fr", "Limoges CSP": "https://csp.billetterie-club.fr/"};
const VIDEOS = {"JDA Dijon|SIG Strasbourg": "8Vqb6H6x_9M", "Boulazac Basket|Chorale Roanne": "M3oDhwaBoh8", "Élan Chalon|Limoges CSP": "_oM6uOzcVaQ", "Saint-Quentin BB|JL Bourg": "WG5ztkzkwlA", "BCM Gravelines-Dunkerque|Le Mans Sarthe Basket": "uy6Un9lkEPc", "Nanterre 92|Élan Béarnais": "3wFJ9HvNIho", "SLUC Nancy|Paris Basketball": "cCpJwI0GWoI", "Cholet Basket|LDLC ASVEL": "a6sraS4eAHY", "Chorale Roanne|Nanterre 92": "_hCVjSYpnFs", "SIG Strasbourg|Boulazac Basket": "KealFzn4k-E", "SLUC Nancy|Cholet Basket": "N93rwgXFpKU", "Élan Béarnais|JDA Dijon": "BhBiqut1Qy8", "Limoges CSP|Saint-Quentin BB": "lnt9Y7TUiQU", "JL Bourg|Élan Chalon": "8xyQZQD_0mg", "BCM Gravelines-Dunkerque|LDLC ASVEL": "_9uZpz6Zey4", "Le Mans Sarthe Basket|Paris Basketball": "-rd1qrgWaLU", "JDA Dijon|Limoges CSP": "qqXJmb8eH58", "Cholet Basket|Élan Béarnais": "aB_tF-6K_gI", "Nanterre 92|BCM Gravelines-Dunkerque": "i2TLmd_SPD4", "Boulazac Basket|JL Bourg": "r4kjIUs0o28", "Saint-Quentin BB|Le Mans Sarthe Basket": "6jGbZAhdjys", "Paris Basketball|SIG Strasbourg": "TqyC76-3vGo", "LDLC ASVEL|Chorale Roanne": "zMDVSPK7EjE", "SIG Strasbourg|Chorale Roanne": "MeN6vC5vaAM", "SLUC Nancy|Nanterre 92": "ZVzu2bUJPAo", "Élan Béarnais|Saint-Quentin BB": "IwE711pm61o", "Cholet Basket|Élan Chalon": "UFXckOoPL68", "Limoges CSP|LDLC ASVEL": "_l7JGNapasg", "Paris Basketball|Boulazac Basket": "EDGvmu8LmQc", "Saint-Quentin BB|JDA Dijon": "cSzZ3iIO3h0", "Boulazac Basket|Le Mans Sarthe Basket": "GYZ825jn3A8", "JL Bourg|BCM Gravelines-Dunkerque": "lu7jWpIXX54", "Élan Chalon|SIG Strasbourg": "W4hKphg7yEA", "Nanterre 92|Cholet Basket": "fgWNVG5itnY", "Chorale Roanne|Paris Basketball": "pDsCanLFVxM", "LDLC ASVEL|SLUC Nancy": "Xf6v5pkAKvc", "Élan Béarnais|Limoges CSP": "CT-x6hkVjWQ", "JDA Dijon|SLUC Nancy": "C_eXGrLknUQ", "BCM Gravelines-Dunkerque|Chorale Roanne": "HYC-CZZHdOg", "Le Mans Sarthe Basket|Élan Béarnais": "XqwjPWXxgEI", "Limoges CSP|Boulazac Basket": "74yZPyKS7t8", "SIG Strasbourg|Cholet Basket": "i2oYGUjYcqU", "JL Bourg|Nanterre 92": "9iCHqC7rBVk", "Saint-Quentin BB|LDLC ASVEL": "otycZV1ooVA", "Paris Basketball|Élan Chalon": "lcBpH-ULGBw", "Boulazac Basket|BCM Gravelines-Dunkerque": "T-oZYhX3nd8", "Cholet Basket|JDA Dijon": "65o6FbSVh1w", "Chorale Roanne|Saint-Quentin BB": "VLd1qNlTN3s", "Nanterre 92|Élan Chalon": "jcJHCoeNUVU", "SLUC Nancy|Limoges CSP": "MMkFwIjFZ_A", "LDLC ASVEL|Élan Béarnais": "nOAM7fyENAU", "Paris Basketball|JL Bourg": "Bj7fIQW0txM", "SIG Strasbourg|Le Mans Sarthe Basket": "uMnV4Coyr4I", "Élan Béarnais|SIG Strasbourg": "JKINPlIije0", "Élan Chalon|Boulazac Basket": "C1xK-Fj1hUY", "Saint-Quentin BB|Cholet Basket": "ixEtMqll3pM", "Limoges CSP|Paris Basketball": "-V6eR4akhHE", "BCM Gravelines-Dunkerque|SLUC Nancy": "ifY7mpHeTSo", "JDA Dijon|Nanterre 92": "ESEKQXDZk4I", "Le Mans Sarthe Basket|LDLC ASVEL": "txzCEoDfab4", "Chorale Roanne|Limoges CSP": "hKrlGwKyogo", "JDA Dijon|Le Mans Sarthe Basket": "WjYvfBGJSso", "Élan Chalon|Saint-Quentin BB": "P3-PqzOXiWc", "SLUC Nancy|Élan Béarnais": "TwIy21dXljw", "Cholet Basket|Boulazac Basket": "egrzLrVXJx8", "Nanterre 92|SIG Strasbourg": "LdsPfW_HNmg", "Paris Basketball|BCM Gravelines-Dunkerque": "4bZ4hrA7W38", "LDLC ASVEL|JL Bourg": "Zl0viGWCqNE", "Le Mans Sarthe Basket|Chorale Roanne": "kIFJA-uWyBI", "Saint-Quentin BB|Nanterre 92": "ccKkAmzAYqA", "Limoges CSP|Cholet Basket": "wIPQ_YftMe0", "BCM Gravelines-Dunkerque|Élan Chalon": "RbjG3HYjaCE", "JL Bourg|JDA Dijon": "Hdk8wqY06Lw", "Boulazac Basket|SLUC Nancy": "HHwsDEagKbQ", "SIG Strasbourg|LDLC ASVEL": "wpALchjrNoc", "Chorale Roanne|Élan Béarnais": "O6NVmQ6WCQE", "SLUC Nancy|Saint-Quentin BB": "bCT-41SPMvw", "Cholet Basket|JL Bourg": "p8T9qVeOoqk", "Nanterre 92|Limoges CSP": "mgH7zxaWm4s", "Élan Chalon|Le Mans Sarthe Basket": "84Gmcbev--w", "SIG Strasbourg|BCM Gravelines-Dunkerque": "hl0SVQYvJw4", "LDLC ASVEL|Paris Basketball": "ezWDNpnNnVY", "Chorale Roanne|SLUC Nancy": "1P3LpzMylkg", "Élan Béarnais|Élan Chalon": "kjpsjPPY4zc", "Boulazac Basket|Saint-Quentin BB": "8erPFqCHZUE", "BCM Gravelines-Dunkerque|Cholet Basket": "wZ5aDZt3rUk", "Le Mans Sarthe Basket|Limoges CSP": "XlusfQhYxG8", "LDLC ASVEL|Nanterre 92": "PYSGa8fEPao", "Paris Basketball|JDA Dijon": "aRjsz-ttSC8", "Cholet Basket|Paris Basketball": "JvWsT5G5XIM", "Nanterre 92|Le Mans Sarthe Basket": "ssgSwDM0OpU", "Le Mans Sarthe Basket|JL Bourg": "wjX1SdypCoc", "JL Bourg|Chorale Roanne": "MeN6vC5vaAM"};
const LAST_UPDATE = "22/12/2026";
