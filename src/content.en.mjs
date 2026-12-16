export const projects = {
  kudy: {
    title: 'Kudy jsem měl běžet',
    kind: 'Orienteering · Route analysis',
    short: 'My watch tells me where I ran. I wanted to know where I lost time and what I might try on my next run.',
    intro: 'Should I have gone straight over the hill or taken the path around it? After a race I can see the route I ran. I wanted to see the one I didn’t take.',
    actions: ['Microsoft Store', 'macOS', 'Code and method'],
    sections: [
      ['What a split time can’t tell me', 'I might lose a minute between two controls by picking the slower route. Or I might choose well and spend a minute looking for the flag. They look the same in the results, but I’d train very differently for each.'],
      ['Same hill, different runner', 'I designed an app that brings together a Garmin track, the race map and split times from ORIS, the Czech orienteering results system. It uses my previous runs to estimate my pace on different terrain and gradients, then looks for a fast route on each leg and compares it with mine.', 'tereny'],
      ['Back to the map', 'I can pick a leg where the estimated time loss is high and take a closer look. If a track was overgrown and the map didn’t show it, the model can get it wrong. It gives me a starting point for reviewing my race.', 'ztraty'],
      ['From my own runs to a release', 'I use AI to help write and test the software. The route calculations themselves use geometry and rules. The app runs on Windows and Apple silicon Macs. Maps and GPS tracks stay on the runner’s computer. It fetches public data, such as elevation for the area, online.'],
    ],
  },
  ctu: {
    title: 'Čtu ve městě',
    kind: 'Reading festival and mobile app',
    short: 'We turn a square in Frýdek-Místek into a living room for readers. I’m one of the volunteers working on the website, the app and the festival itself.',
    intro: 'Everyone brings their own book to our festival. Some read in the town square, others in slippers in a villa, or even in a boat on the Olešná reservoir.',
    actions: ['Festival website', 'Google Play', 'About the app'],
    sections: [
      ['A festival across town', 'When events are spread across town, people need to find out what’s happening and where. I help keep the programme up to date and work on the website, graphics and social media. I’m also trying to make it easier for our team to send newsletters to readers.', 'namesti'],
      ['A book for the way home', 'What would still be useful once we’d packed up the last armchair? Alongside the festival map and programme, we built a way to discover books. If a cover and blurb catch my eye, I swipe right to add the book to my reading list. I can log my reading in the diary later.', 'ctuapp'],
      ['My part in it', 'I helped come up with the idea, design the screens, develop the app and test it. We released it on Google Play as Knižní seznamka a deník. I also help set up and run the events themselves.'],
    ],
  },
  nebe: {
    title: 'Nebe Peklo Ráj',
    kind: 'Long-distance challenge in development',
    short: 'I’m preparing a route, website and rules for a challenge that takes you from Nebeská Rybná through Peklo to the Bohemian Paradise.',
    intro: 'The place names on this route take you from heaven through hell to paradise. How do you compare two attempts if one person sets off on Saturday morning and another starts a month later?',
    actions: ['Challenge website', 'Route and elevation', 'Rules'],
    sections: [
      ['Three places, one direction', 'The route starts at the church in Nebeská Rybná in the Orlické Mountains. It passes Bartoňova útulna in Peklo and continues to Český ráj, the Bohemian Paradise. If the full distance feels like too much, you can choose either of the two stages.', 'trasa'],
      ['What counts towards your time', 'I’m writing the rules so people can start whenever they like. You can sleep or stop for food, but the clock keeps running. If you leave the route to get water, you rejoin at the same spot. Supported and unsupported attempts are ranked separately.'],
      ['When you can set off', 'I built the website with the route and rules. I’m working on checking attempts from GPX files so a phone or watch is all you need to record one. I’m aiming for a May 2027 launch. The route may still change before then.'],
    ],
  },
  atlas: {
    title: 'World Through Their Eyes',
    kind: 'Interactive historical atlas',
    short: 'How much of the world might a merchant in Rome have known in 100 CE? Change the place, year and role, then see what the surviving sources support.',
    intro: 'An account of a journey to India might have reached Rome. Does that mean every Roman knew about India? I wanted to make that distinction visible on a map.',
    actions: ['Open the atlas', 'GitHub', 'Source checks'],
    sections: [
      ['Two maps of the same world', 'I can put Rome and Han China side by side in 100 CE and look up the evidence for each place. A first-hand visit and a story passed on by someone else carry different weight. Grey means the dataset has no relevant evidence for that time and perspective. People may still have known the place.', 'srovnani'],
      ['What one person might have known', 'I drop a figure on the map, pick a year and give them a role. When I switch from an ordinary resident of Rome to a merchant, the model also considers trade connections. Moving the figure or changing the date recalculates the view using settlement patterns and evidence for that place and time.', 'atlas'],
      ['Where the estimates begin', 'A surviving text might tell us that a place was known in a society. It rarely tells us who heard about it. The atlas separates evidence about that society from estimates for an individual observer. I can switch off the reconstruction to see just the documented evidence.'],
      ['Checking the sources', 'I design how people move between perspectives and test what happens as I change the place and year. AI helps me write the code and compare claims against passages in the sources. Some records only have a confirmed reference. Others still need checking. None has had expert review yet. The atlas is in public beta.'],
    ],
  },
  collatz: {
    title: 'The Collatz conjecture',
    kind: 'Number theory · Lean 4',
    short: 'Assuming Bařina’s verification up to 2^71, any nontrivial positive cycle must have at least 115 local minima. What exactly did Lean check?',
    intro: 'Starting at 27, I get all the way up to 9,232 before reaching 1. What if a number eventually led back to itself without ever reaching 1?',
    actions: ['Theorem in Lean 4', 'Code and notes', 'Try a number'],
    sections: [
      ['Two ways the conjecture could fail', 'Start with a positive integer. If it’s even, halve it. If it’s odd, multiply by three and add one. The Collatz conjecture says this always leads to 1. What drew me in was that a few lines of code let me try it, yet even a billion successful tests wouldn’t prove it. If it failed for some number, the sequence would either enter a different cycle or grow beyond every bound. Here I’m looking at the first possibility.'],
      ['What I count in a cycle', 'The experiment on my homepage counts each step separately. The proof uses a shortcut. An odd step always gives an even result, so I go straight to (3n + 1) / 2. That shortens the familiar cycle to 1 → 2 → 1. In this version, a local minimum is an odd term preceded by an even one in the cycle. This is where the sequence turns upwards.'],
      ['How many minima would another cycle need?', 'I assume that every positive integer up to and including 2<sup>71</sup> reaches 1, drawing on David Bařina’s computation. Under that assumption, <strong>every nontrivial positive cycle has at least 115 local minima</strong>. That rules out cycles with 114 or fewer minima. The cycle itself could have many more steps than minima.'],
      ['Earlier work', 'Simons, de Weger and Hercher studied the number of local minima. In Lean 4, Justin Alick ruled out cycles with up to 101 minima and Lee Marshall extended that bound to 111. My project builds on their proofs to cover 112 through 114. At 114, the earlier estimates left one candidate that needed a sharper bound to rule it out.'],
      ['Where AI and Lean fit in', 'I choose subproblems, decide what checks to run and compare the results. I use AI to explore approaches, write programs that generate proof data and translate arguments into Lean 4. Lean’s kernel checks the proof steps. For <code>no_114_cycle_barina_only</code>, it checks that the bound on minima follows from the assumption. The proof takes Bařina’s computation as an input.'],
      ['What’s still open', 'A cycle with 115 or more minima could still exist. Even if we ruled out all other cycles, we’d still have to show that no sequence escapes to infinity. The full conjecture remains open.'],
    ],
  },
  complexity: {
    title: 'Integer Complexity Lab',
    kind: 'Number theory · Computational experiment',
    short: 'How many ones do I need to write 2^k − 1? I search for short expressions and test whether a shorter one is possible.',
    intro: 'I could add up fifteen ones to make 15. If I write it as 3 × 5 instead, I only need eight. How do I know I can’t do it with seven?',
    actions: ['Results and evidence', 'Code on GitHub'],
    sections: [
      ['The cost of a number', 'I can use ones, addition, multiplication and parentheses. Each one costs a point. The lowest possible cost is called integer complexity. For 15, I can try every way of splitting the ones between the two sides of the last addition or multiplication. Seven ones can make at most 12, so eight is the minimum.'],
      ['Strings of ones', 'I’m drawn to numbers of the form 2<sup>k</sup> − 1 because they all look alike in binary. They’re strings of ones. What happens to the cost when I have to build them with arithmetic?'],
      ['Finding an expression is half the job', 'An expression for 2<sup>64</sup> − 1 using 132 ones gives me an upper bound. I can evaluate it and count the ones. For the lower bound I also need to rule out every expression with 131 ones or fewer. A certificate breaks that argument into smaller claims so a separate program can check why no cheaper sum or product works.'],
      ['Results for k from 62 to 69', 'Two implementations of the same method agreed on all eight values. For k from 62 to 67, two checkers also accepted a lower-bound certificate and rejected a deliberately corrupted copy. I treat those six minima as computationally verified.', 'bounds'],
      ['The missing lower bounds', 'For k = 68 and 69, I have expressions using 141 and 144 ones respectively. That tells me those counts are enough. Without lower-bound certificates, a shorter expression is still possible. Both programs could have missed the same shortcut.'],
      ['What Lean 4 checked', 'For the checker written in Lean, there’s a proof that whenever it accepts a certificate, the lower bound holds. For k = 40, Lean’s kernel also checked a specific lower bound of 82. At k = 61, the kernel verified an expression using 127 ones. The lower-bound check used <code>native_decide</code>, which also relies on the compiler. There’s no formal Lean verification of the values for k from 62 to 69 in this project yet.'],
      ['How I work on it', 'I choose the numbers to investigate and decide what evidence I’ll need. AI helps me design algorithms, write code and formalise proofs. One test I care about is whether the checker spots an error deliberately introduced into a certificate. I’d like to find a way to generate and check the missing lower bounds next.'],
    ],
  },
}

export const smaller = [
  ['Timetable on my Garmin', 'I made a watch widget so I could check my next lesson without getting my phone out. It pulls my timetable from Škola OnLine.', 'sol-garmin-rozvrh'],
  ['A game in a single QR code', 'How much of a game fits inside one QR code? I packed in the whole game, including the rendering code. Once scanned, it runs without a server.', 'QRDOOM'],
  ['Agent Command Desk', 'When I work with Claude Code, I want to see which files are changing. I built a desktop window where I can follow tasks, review edits and queue my next messages.', 'agent-command-desk', 'desk'],
  ['The Forgotten Cellar', 'I started learning Unity for my Silver Duke of Edinburgh’s Award. I made a 2D game where you explore a cellar and collect equipment.', 'The-Forgotten-Cellar'],
]

export const experiences = [
  ['Čtu ve městě', 'Volunteering', 'I’m part of the team that organises this reading festival in Frýdek-Místek. I work mainly on the website, the app and keeping readers up to date.'],
  ['ROŽNOC', 'November 2026', 'In Rožnov pod Radhoštěm, I showed how I analyse GPS tracks from orienteering races and how AI helped me develop the app.'],
  ['St Wenceslas Music Festival and Hudební výlety', '2026', 'I helped with concert production, setting up venues and whatever needed doing on the day.'],
  ['Erasmus+ and Eurocamps', '2025–2026', 'I took part in three exchanges in Czechia and Germany. We worked in teams on sport, sustainability and digital literacy.'],
  ['The Duke of Edinburgh’s Award', 'Since 2024', 'I completed Bronze in 2024 and Silver the following year, then started Gold. I volunteered at the town library and the Kapitola bookshop, ran, played music and learnt to code.'],
]

export const results = [
  ['40:07', 'Hornická desítka', '10 km · Frýdek-Místek, 2026'],
  ['11:21.25', 'On the track in Třinec', '3,000 m · 2026'],
  ['2nd', 'Běhej lesy Karlštejn', '18 km · Men U18, 2026 · PDF'],
  ['8th', 'Bohemia', 'Orienteering · H16B, 2025 · PDF'],
]
