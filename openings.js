// [name, your side, level, moves, idea, watch out]
const OPENINGS=[
["Italian Game","w","Beginner","e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O","Aim the bishop at f7, castle, build the center.","Check e4 is defended when the knight comes to f6."],
["Evans Gambit","w","Gambit","e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O","Give up the b-pawn to win time and the center.","You are a pawn down, so keep attacking."],
["Fried Liver Attack","w","Gambit","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3","Sacrifice a knight to drag the king out.","Only works if Black takes on d5. Na5 is their best reply."],
["Ruy Lopez","w","Intermediate","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O","Pressure the knight that guards e5.","Retreat the bishop when pawns chase it."],
["Scotch Game","w","Beginner","e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4","Open the center early.","Watch for quick attacks on your e4 pawn."],
["Four Knights","w","Beginner","e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5","Simple, safe development.","Do not copy moves forever."],
["Vienna Gambit","w","Gambit","e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4","Hit e5 with the f-pawn and grab space.","Do not take twice on e5 before Black answers with d5."],
["King's Gambit","w","Gambit","e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5","Trade a flank pawn for the center.","Your king gets drafty. Play carefully."],
["Danish Gambit","w","Gambit","e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2","Two pawns for two monster bishops.","If the attack fizzles you are two pawns down."],
["Smith-Morra Gambit","w","Gambit","e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O","A pawn for fast development against the Sicilian.","Put rooks on the open files."],
["London System","w","Beginner","d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3","Same setup against almost anything.","Look after b2 if the black queen goes to b6."],
["Queen's Gambit Declined","w","Intermediate","d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3","Offer the c-pawn to fight for the center.","Develop before grabbing pawns."],
["Queen's Gambit Accepted","w","Intermediate","d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6","Win the c4 pawn back with the bishop.","No need to rush to recover it."],
["English Opening","w","Intermediate","c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O","Control d5 from the side.","It is slow, so know your plan."],
["Sicilian: Open","b","Intermediate","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6","Trade a side pawn for a center pawn.","Sharp: do not fall behind in development."],
["French Defense","b","Beginner","e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7","Solid pawn chain, then strike with c5.","Your c8 bishop can get stuck."],
["Caro-Kann","b","Beginner","e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6","Challenge e4 and keep your bishop free.","Play h6 so the bishop is not trapped."],
["Scandinavian","b","Beginner","e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6","Hit e4 on move one.","Move your queen to safety and leave it there."],
["Two Knights Defense","b","Intermediate","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6","The best answer to an early Ng5.","Do not recapture on d5 with the knight."],
["Stopping the Scholar's Mate","b","Beginner","e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6","Block the queen and protect f7.","g6 on move 2 loses a rook to Qxe5+. Play Nc6 first."],
["Englund Gambit","b","Gambit","d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2","A trappy surprise against d4.","Objectively bad if White knows it."],
["King's Indian Defense","b","Intermediate","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5","Let White build a center, then hit it.","Do not sit passively."],
["Slav Defense","b","Intermediate","d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5","Support d5 without locking in your bishop.","You cannot usually keep the c4 pawn."],
["Sicilian Dragon","b","Intermediate","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O","Fianchetto bishop rakes the long diagonal.","Races on opposite sides are sharp."],
["Petrov Defense","b","Beginner","e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5","Counterattack e4.","Play d6 before taking on e4."]
];
if(typeof module!=="undefined")module.exports=OPENINGS;
