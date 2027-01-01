import type { Easy } from './easy';
const r = String.raw;
export const EASY_CN: Record<string, Easy> = {
layers: {
  parts: [
    { h: 'One large problem, five smaller ones', p: ['A message to a friend must become signals on a cable or in the air, find its way through many networks, survive losses, and reach the right program. One program that does all this could hardly be written, and never be changed.', 'So the work is divided into layers. Each layer solves one problem, offers a service to the layer above it, and uses the service of the layer below it. The rules by which the same layer on two machines talks to each other are called a protocol. As long as the service stays the same, one layer can be replaced without touching the others. That is why the same browser works over a cable and over Wi-Fi.'] },
    { h: 'The five layers', p: ['The table shows what each layer connects, and which address it uses. An IP address belongs to a computer in the worldwide network. A MAC address belongs to a network card and is used only inside one local network. A port number belongs to a program on the computer.', 'The OSI model has seven layers. It puts presentation and session between application and transport.'], pic: r`   layer         connects            address
   application   user programs       names, e.g. URL
   transport     program - program   port number
   network       computer - computer IP address
   link          over one link       MAC address
   physical      bits as signals     none` },
    { h: 'Headers', p: ['Each layer puts its own information, the header, in front of the data that it gets from above. This is called encapsulation. The receiver takes the headers off in the opposite order.', 'The headers cost some capacity. Example: a program sends 1460 bytes. TCP adds 20 bytes, IP adds 20, and Ethernet adds 18. Then 1518 bytes are sent, and 1460 / 1518 = 96.2% of them are real data. With only 100 bytes of data it would be 100 / 158 = 63.3%.'], pic: r`   transport             [TCP | data]
   network          [IP | TCP | data]
   link       [Eth | IP | TCP | data | Eth]` },
    { h: 'Who reads which header?', p: ['A hub works at the physical layer. It repeats the bits on all its ports and reads no address. A switch works at the link layer and reads MAC addresses. A router works at the network layer and reads the IP address, to find the next part of the way.', 'So the link header is new on every link, while the IP address of the target stays the same from end to end, if no router on the way changes addresses. Routers and switches normally do not read the transport and application data.'] },
    { h: 'Circuit switching or packet switching', p: ['With circuit switching, a part of each link is reserved for a call before it starts. Nobody has to wait later, but the part is lost while the caller is silent. With packet switching, the data is cut into packets, and the links are shared as needed. A packet may have to wait in a queue.', 'Example: a link has 1 Mbps, and an active user needs 100 kbps. Circuit switching allows 10 users. Now let each user be active only 10% of the time, and let 25 users share the link with packets. The link is overloaded only if more than 10 are active at once. The program adds up these binomial probabilities. The result is about 1 in 86,000.'], code: r`from math import comb
n, p = 25, 0.1
too_many = sum(comb(n, k) * p**k * (1 - p)**(n - k)
               for k in range(11, n + 1))
print(f'{too_many:.6f}')`, lang: 'py', out: '0.000012\n' },
    { h: 'Store and forward', p: ['A router receives a whole packet before it sends it on. Let one packet need the time t for one link, and ignore all other delays. Over N links the first packet needs N × t. The next one follows directly behind it, and arrives t later. So P packets need (N + P - 1) × t.', 'Example: 4 packets, 3 links, t = 2 ms. The time is (3 + 4 - 1) × 2 = 12 ms. If the same data is sent as one large packet, t is 8 ms, and the time is 3 × 8 = 24 ms. Small packets let the links work at the same time. But each packet needs its own header, so they should not be too small.'], pic: r`   time in ms  0   2   4   6   8   10  12
   link 1      | 1 | 2 | 3 | 4 |
   link 2          | 1 | 2 | 3 | 4 |
   link 3              | 1 | 2 | 3 | 4 |` },
    { h: 'Datagrams and virtual circuits', p: ['There are two kinds of packet switching. With datagrams, as in the Internet, each packet carries the full address of the target, and routers decide for each packet alone. Packets of one message can take different ways and arrive in another order.', 'With a virtual circuit, a path is chosen first, and all packets follow it in order. But the links are still shared, so packets can still wait in queues. That is the difference to a real circuit.'] },
  ],
  words: [['protocol', 'the rules by which two machines talk'], ['header', 'the information that a layer adds to the data'], ['encapsulation', 'packing the data of the layer above behind a header'], ['packet', 'a piece of data with its header'], ['store and forward', 'receive the whole packet, then send it on'], ['datagram', 'a packet that is routed on its own'], ['virtual circuit', 'a fixed path over shared links']],
  ask: [['Which address does a router read to send a packet on?', 'The IP address of the target.'], ['6 packets go over 2 links, and each needs 5 ms for one link. When has all arrived?', '(2 + 6 - 1) × 5 = 35 ms.'], ['Why does a voice call over a reserved circuit waste capacity?', 'The reserved part stays unused while nobody speaks.']],
},
delay: {
  parts: [
    { h: 'Two times that must not be mixed up', p: ['A link of 4 Mbps accepts 4,000,000 bits in each second. A frame, which is a packet of the link layer, with 8000 bits needs 8000 / 4,000,000 s = 2 ms until its last bit is in the cable. This is the transmission delay, Tt = bits / speed of the link.', 'Each bit then travels through the cable at about 2 × 10⁸ m/s. For 3800 km this takes 3.8 × 10⁶ / (2 × 10⁸) s = 19 ms. This is the propagation delay, Tp = distance / speed of the signal.', 'Tt depends on the size of the frame and not on the distance. Tp depends on the distance and not on the size. A faster link makes only Tt smaller. Our frame has arrived completely after 2 + 19 = 21 ms.'] },
    { h: 'Several links', p: ['In each router there are two more parts: a short processing delay, and the queueing delay, which depends on how many packets are waiting.', 'Throughput is the amount of data that really arrives per second. If the links on a path have 10, 2 and 5 Mbps, no more than 2 Mbps can arrive, because all bits must pass the slowest link. It is called the bottleneck. The speeds are not added and not averaged.'] },
    { h: 'Stop and wait', p: ['Frames can be lost. So the receiver confirms each frame with a short message, the ACK. In the simplest method the sender sends one frame, and waits for its ACK before it sends the next.', 'The last bit of the frame is out at Tt. It arrives at Tt + Tp. The ACK travels back, and we ignore its short sending time. So it arrives at Tt + 2Tp, and then a new round begins. The sender was busy only for Tt. The busy part is Tt / (Tt + 2Tp) = 1 / (1 + 2a), with a = Tp / Tt.', 'In our example a round takes 2 + 2 × 19 = 40 ms. The link is busy for 2 / 40 = 5% of the time. Of the 4 Mbps only 0.2 Mbps are used.'], pic: r`   sender                     receiver
   0 ms    frame starts
   2 ms    last bit is out
                              21 ms  complete
   40 ms   ACK is here    <-- 21 ms  ACK starts` },
    { h: 'A window of frames', p: ['The sender can use the empty time. With a sliding window of size W, it may have up to W frames on the way without an ACK. Each ACK that arrives allows a new frame.', 'In one round it sends W frames, so the busy part is W / (1 + 2a), but never more than 1. The link is always busy if W ≥ 1 + 2a. Here this is 40 / 2 = 20 frames.', 'Another way to see it: in one round of 40 ms the link can take 4,000,000 × 0.04 = 160,000 bits, which are 20 frames of 8000 bits.'] },
    { h: 'After a loss', p: ['If every frame is lost with probability p, independently of the others, a frame needs on average 1 / (1 - p) tries. For p = 0.2 this is 1.25.', 'With a window there are two ways to repeat. In Go-back-N the receiver accepts frames only in the right order. After a loss the sender repeats the lost frame and all frames after it. In selective repeat the receiver stores frames that arrive early, and only the lost frame is sent again. This saves capacity but needs memory at the receiver.'] },
    { h: 'How many sequence numbers?', p: ['Each frame carries a sequence number with k bits. There are 2ᵏ numbers, and after the last one they start again at 0. How large may the window be?', 'Assume that W frames arrive, but all their ACKs are lost. The receiver now expects the next number. The sender repeats the old frames. An old frame must not look like a new one.', 'In Go-back-N the receiver accepts only one number, the next one. It must differ from the W old ones, so W + 1 ≤ 2ᵏ and W is at most 2ᵏ - 1. In selective repeat the receiver accepts W new numbers. They must all differ from the W old ones, so 2W ≤ 2ᵏ and W is at most 2ᵏ⁻¹.'] },
    { h: 'The whole example', p: ['For W = 20, Go-back-N needs 21 different numbers. 4 bits give 16, and 5 bits give 32, so 5 bits. Selective repeat needs 40 numbers, so 6 bits.', 'In the exam, write Tt and Tp first, both in ms. Multiply bytes by 8. And read whether the ACK takes time to send. If it does, add this time to the round.'], code: r`Tt = 8000 / 4e6 * 1000          # ms
Tp = 3800e3 / 2e8 * 1000        # ms
round_trip = Tt + 2 * Tp
W = 1
while W * Tt < round_trip - 1e-9:
    W += 1
def bits(numbers):
    k = 0
    while 2 ** k < numbers:
        k += 1
    return k
print(Tt, Tp, round_trip, W)
print(bits(W + 1), bits(2 * W))`, lang: 'py', out: '2.0 19.0 40.0 20\n5 6\n' },
  ],
  words: [['transmission delay', 'time to put all bits into the link'], ['propagation delay', 'time a bit needs to travel to the other end'], ['throughput', 'data that really arrives per second'], ['bottleneck', 'the slowest link of a path'], ['ACK', 'a short message that confirms a frame'], ['window W', 'frames that may be on the way without an ACK'], ['Go-back-N', 'repeats the lost frame and all after it'], ['selective repeat', 'repeats only the lost frame']],
  ask: [['Tt = 1 ms and Tp = 2 ms. What part of the time is the link busy with stop and wait?', '1 / (1 + 2 × 2) = 20%.'], ['Which window keeps this link always busy?', '1 + 2 × 2 = 5 frames.'], ['Sequence numbers have 5 bits. What are the largest windows?', '31 for Go-back-N, and 16 for selective repeat.']],
},
errors: {
  parts: [
    { h: 'Redundancy', p: ['On a cable or in the air, a 0 can turn into a 1. If every row of bits is a possible message, the receiver cannot notice this. So the sender adds extra bits, which are computed from the data. Then only some of all possible words are valid. An invalid word shows that there was an error.', 'The simplest code adds one parity bit, so that the number of 1s becomes even. 1011 becomes 10111. If one bit turns, the number of 1s is odd, and the receiver notices it. If two bits turn, it is even again. So parity finds every odd number of errors, but no even number.'] },
    { h: 'The Hamming distance', p: ['The Hamming distance of two words is the number of places where they differ. Compute the XOR of the words and count the 1s: 10110 and 11100 give 01010, so the distance is 2.', 'For a code, take the smallest distance d between any two of its words. Example: the code 00000, 01011, 10101, 11110 has the six distances 3, 3, 4, 4, 3 and 3. So d = 3. For parity, d = 2.'] },
    { h: 'What a code can do', p: ['An error stays hidden only if it turns one code word into another one. This needs at least d changes. So up to d - 1 errors are always detected.', 'To correct, the receiver chooses the nearest code word. After e errors the received word has distance e from the right word, and at least d - e from any other. The right one is nearer if e < d - e. So ⌊(d - 1) / 2⌋ errors can be corrected.', 'With d = 3 we can detect 2 errors, or correct 1. Turn it round: to correct 2 errors, a code needs d = 5.'], pic: r`   d = 3

   word A  o-----.-----.-----o  word B
           0     1     2     3   changes

   1 change from A: A is still the nearest
   2 changes from A: B is nearer, but this is
   not a code word, so the error is detected` },
    { h: 'How many check bits for one error?', p: ['Let a word have m data bits and r check bits. To correct one error, the check bits must tell which of the m + r places is wrong, or that none is. These are m + r + 1 cases, and r bits can show 2ʳ different patterns. So 2ʳ ≥ m + r + 1.', 'For m = 8, r = 3 gives 8 ≥ 12, which is false. r = 4 gives 16 ≥ 13, which is true. So 4 check bits are needed. The Hamming code reaches this limit.'] },
    { h: 'CRC: a division without borrowing', p: ['Parity is too weak for errors that lie close together. The cyclic redundancy check, CRC, uses division. Sender and receiver agree on a generator G with r + 1 bits. The sender adds r zeros to the data and divides by G. The subtraction in each step is XOR, so there is no borrow. The remainder has r bits and takes the place of the zeros.', 'Example: the data is 10110, and G = 1101. G has 4 bits, so we add 3 zeros. Whenever the first bit that is left is 1, put G below it. The remainder is 101, and 10110101 is sent.'], pic: r`   1 0 1 1 0 0 0 0
   1 1 0 1
   -------
     1 1 0 0
     1 1 0 1
     -------
           1 0 0 0
           1 1 0 1
           -------
             1 0 1   remainder` },
    { h: 'What the receiver does', p: ['The receiver divides the whole received word by G. XOR with the remainder in the last r places makes the word divisible, so the result must be 0. The program divides the sent word, and then a word with one wrong bit.', 'An error stays hidden only if the pattern of wrong bits is itself divisible by G. If G has r + 1 bits and ends in 1, every burst of at most r bits is found. A burst is a group of errors that lie close together.'], code: r`def rest(word, g):
    w = [int(c) for c in word]
    for i in range(len(w) - len(g) + 1):
        if w[i]:
            for j in range(len(g)):
                w[i + j] ^= int(g[j])
    return ''.join(map(str, w[-(len(g) - 1):]))

print(rest('10110' + '000', '1101'))
print(rest('10110101', '1101'))
print(rest('10010101', '1101'))     # one wrong bit`, lang: 'py', out: '101\n000\n011\n' },
    { h: 'The checksum of the Internet', p: ['TCP and IP use addition, because this is fast in software. Add all words. If a carry comes out at the left, add it again at the right. This is called one\u2019s complement addition. At the end flip all bits. The Internet uses words of 16 bits, and exam questions often use fewer.', 'Example with 4 bits: 1100, 1010 and 0011. 12 + 10 + 3 = 25 = 1 1001. The carry comes back: 1001 + 1 = 1010. Flipped, the checksum is 0101.', 'The receiver adds all words and the checksum: 25 + 5 = 30 = 1 1110, and 1110 + 1 = 1111. Only 1s means that no error was found.'] },
  ],
  words: [['parity bit', 'makes the number of 1s even'], ['Hamming distance', 'the number of places where two words differ'], ['d', 'the smallest distance in a code'], ['generator', 'the fixed divisor of a CRC'], ['CRC', 'check bits from a division with XOR'], ['burst', 'errors that lie close together'], ['checksum', 'the flipped sum of all words']],
  ask: [['A code has d = 6. How many errors can it always detect, and how many can it correct?', 'It detects 5 and corrects ⌊5/2⌋ = 2.'], ['The generator is 100101. How many zeros are added to the data?', '5, one less than its number of bits.'], ['What does the receiver of a CRC expect after the division?', 'The remainder 0.']],
},
medium: {
  parts: [
    { h: 'One channel, many stations', p: ['On a radio channel, or on a cable to which many computers are connected, everybody receives everything. If two stations send at the same time, the signals mix, and both frames are destroyed. This is a collision.', 'There is no central station that gives permission. So each station needs a rule that tells it when to send, and what to do after a collision. Such rules are called medium access control. MAC in MAC address is the short form of it.'] },
    { h: 'ALOHA', p: ['In pure ALOHA a station sends whenever it has a frame. After a collision it waits for a random time and tries again. In slotted ALOHA, time is divided into slots of one frame length, and a frame may start only at the beginning of a slot.', 'Let N stations each send in a slot with probability p. The slot is successful if exactly one sends. This has the probability N p (1 - p)ᴺ⁻¹: choose the station, it sends, and the others are silent. The best choice is p = 1/N. For large N the result comes close to 1/e = 36.8%.', 'In pure ALOHA a frame can collide with frames that began up to one frame length before it or after it. The dangerous time is twice as long, and the best value is only 1/(2e) = 18.4%.'], code: r`for N in [2, 10, 1000]:
    p = 1 / N
    print(N, round(N * p * (1 - p) ** (N - 1), 3))`, lang: 'py', out: '2 0.5\n10 0.387\n1000 0.368\n' },
    { h: 'Listen first: CSMA/CD', p: ['CSMA means that a station listens first, and sends only if the channel is free. This avoids many collisions, but not all. A signal needs time to travel. A distant station may still hear silence and begin to send.', 'Classic Ethernet adds CD, collision detection. A station keeps listening while it sends. When it notices a collision, it stops at once and does not waste time on a destroyed frame.'] },
    { h: 'The smallest frame', p: ['Station A starts at time 0. Station B is at the far end. Just before the signal arrives there, at about Tp, B starts too. The news of the collision needs Tp again to come back to A. If A has already finished its frame by then, it believes that all went well.', 'So A must still be sending at the time 2Tp. The condition is Tt ≥ 2Tp, and the smallest frame has 2 × Tp × speed bits.', 'Example: 1 Gbps, 200 m of cable, signal at 2 × 10⁸ m/s. Tp = 1 µs, so the frame must last 2 µs. 2 × 10⁻⁶ × 10⁹ = 2000 bits. If the speed grows ten times, the frame must become ten times longer, or the cable ten times shorter.'], pic: r`   time   A                          B
   0      starts ----->              silent
   Tp     sending             ---->  starts:
                                     collision
   2Tp    hears it  <-----           ` },
    { h: 'The random wait', p: ['After a collision both stations must wait, but not equally long. After collision number n of a frame, a station chooses a random whole number from 0 to 2ⁿ - 1, and waits for so many slots. This is called exponential backoff. In Ethernet the range stops growing after 10 collisions.', 'If two stations choose from 2ⁿ numbers each, they choose the same number with probability 1/2ⁿ. After the first collision this is 1/2, and after the second it is 1/4. So the probability that they collide at both of these next tries is 1/2 × 1/4 = 1/8.'] },
    { h: 'Wi-Fi avoids collisions', p: ['A radio station usually cannot hear others while it is sending, because its own signal is much stronger. Besides, two stations may both reach the access point but not hear each other. So collision detection does not work.', 'Wi-Fi uses CSMA/CA, collision avoidance. A station waits for a random time even when the channel becomes free, then sends the whole frame, and expects an ACK.'] },
    { h: 'Hubs, switches, routers and ARP', p: ['A collision domain is a set of stations whose frames can collide. A hub repeats every signal, so all its ports are one collision domain. At a switch, each port is a domain of its own. A broadcast, a frame to everybody, still passes through a switch. Only a router stops it. So each port of a router is a separate broadcast domain.', 'A switch learns. It notes at which port each source address came in. A frame for an unknown target goes out at all other ports.', 'To send a frame, a computer needs the MAC address of its neighbour, but usually knows only the IP address. ARP asks with a broadcast: who has this IP address? The owner answers with its MAC address.'] },
  ],
  words: [['collision', 'two signals at the same time destroy each other'], ['slot', 'a fixed piece of time'], ['CSMA', 'listen before sending'], ['CD', 'notice a collision while sending, and stop'], ['backoff', 'the random wait after a collision'], ['broadcast', 'a frame to all stations of the local network'], ['ARP', 'finds the MAC address for an IP address']],
  ask: [['Tp is 10 µs, and the link has 10 Mbps. How long is the smallest frame for CSMA/CD?', '2 × 10 µs × 10 bits per µs = 200 bits.'], ['From which numbers does a station choose after its fourth collision?', 'From 0 to 2⁴ - 1 = 15.'], ['Four computers are connected to a switch. How many collision domains and broadcast domains are there?', '4 collision domains and 1 broadcast domain.']],
},
routing: {
  parts: [
    { h: 'Forwarding and routing', p: ['When a packet arrives at a router, the router looks into its table and sends the packet to the next router. This is forwarding, and it takes very little time. The table says for each target which neighbour is next. It does not contain the whole way.', 'Routing is the work that fills these tables. The network is a graph. The routers are nodes, and each link has a cost. We want the shortest paths, but no router knows the whole graph at the beginning, and links can fail at any time.'] },
    { h: 'Distance vector: the equation', p: ['Each router keeps a distance vector, which is a list of its known distances to all targets. From time to time it sends this list to its direct neighbours, and only to them.', 'Let c(v) be the cost of the link to neighbour v, and Dᵥ(x) the distance that v reports to the target x. Every path to x starts with a step to some neighbour. So D(x) = min over all neighbours v of ( c(v) + Dᵥ(x) ). This is the equation of Bellman and Ford. The neighbour that gives the minimum is the next hop.', 'RIP works in this way. It counts each link as 1 and uses at most 15 hops. 16 means "cannot be reached".'] },
    { h: 'Example: two rounds', p: ['In the network below, A knows at the start B with 2 and C with 6. B reports 3 to C and 8 to D. C reports 3 to B and 1 to D.', 'Round 1 for A: C costs min(6, 2 + 3) = 5. D costs min(2 + 8, 6 + 1) = 7, through C. In the same round B finds a better way to D: 3 + 1 = 4.', 'Round 2 for A: through B, D now costs 2 + 4 = 6, and through C 6 + 1 = 7. So A writes 6 with next hop B. In each round use the old tables of all neighbours. After round k a router can know the paths with up to k + 1 links.'], pic: r`        2         3         1
   A ------- B ------- C ------- D
   |         |         |         |
   |         +---- 8 --|---------+
   +--------- 6 -------+

   links: A-B 2, A-C 6, B-C 3, B-D 8, C-D 1` },
    { h: 'Count to infinity', p: ['Take the line A - B - C with cost 1 for each link. B has the distance 1 to C, and A has 2. Now the link between B and C breaks. B hears from A: "I can reach C with 2". B does not know that this way goes through B itself, and writes 2 + 1 = 3. Then A must write 4, B writes 5, and so on.', 'Good news spreads fast, but bad news spreads slowly. In RIP the counting ends at 16. The program shows the values that are written in turn.'], code: r`A, B = 2, None      # distances to C, link B-C is broken
seen = []
while True:
    B = min(A + 1, 16)
    seen.append(B)
    if B == 16: break
    A = min(B + 1, 16)
    seen.append(A)
    if A == 16: break
print(seen)`, lang: 'py', out: '[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]\n' },
    { h: 'Split horizon', p: ['With split horizon, a router does not tell a neighbour about ways that go through this neighbour. In the example A says nothing to B about C. So B knows at once that C cannot be reached.', 'Poisoned reverse is similar. A does mention C to B, but with the distance infinity. Both methods prevent loops of two routers. They cannot prevent every loop of three or more.'] },
    { h: 'Link state: everybody has the map', p: ['In the second method, each router describes only its own links and their costs. This short message is flooded: every router passes it on to all its other neighbours, until all have it. Sequence numbers show which message is newer.', 'Now every router knows the whole graph and runs the algorithm of Dijkstra on it, with itself as the start. In our example A finds B 2, C 5 and D 6. OSPF works in this way.', 'When a link fails, its new state is flooded, and all routers compute again. Nobody trusts the distances of others, so there is no counting to infinity. The price is more memory and more computing in each router.'] },
    { h: 'Comparison, and the whole Internet', p: ['Distance vector: tell your neighbours about the whole network. Link state: tell the whole network about your neighbours.', 'The Internet consists of many autonomous systems. Each of them is a network under one administration. Inside it RIP or OSPF is used. Between them BGP is used. BGP passes on the whole path of autonomous systems, so a router sees at once if its own system is already in it, and avoids the loop. Contracts can be more important there than the shortest way.'] },
  ],
  words: [['next hop', 'the neighbour to which a packet is sent next'], ['distance vector', 'the list of the distances of a router to all targets'], ['link state', 'a description of the links of one router'], ['flooding', 'passing a message on until all have it'], ['split horizon', 'not telling a neighbour about ways through it'], ['autonomous system', 'a network under one administration'], ['BGP', 'the routing protocol between autonomous systems']],
  ask: [['The neighbours B and C cost 1 and 3. They report 9 and 6 to X. What does the router write down?', 'min(1 + 9, 3 + 6) = 9, with next hop C.'], ['To whom does a link state router send its message?', 'To all routers, by flooding.'], ['Which number means "cannot be reached" in RIP?', '16.']],
},
ipv4: {
  parts: [
    { h: 'Why addresses come in blocks', p: ['An IPv4 address has 32 bits. It is written as four numbers from 0 to 255, each for 8 bits. There are 2³² of them, about 4.3 billion. A router cannot keep one row for each address.', 'So neighbouring addresses are given to the same network, and one row stands for all of them. The first bits of an address name the network. They are the prefix. The other bits name the host, which is a computer in this network.'] },
    { h: 'Prefix and mask', p: ['In CIDR notation, /p says that the first p bits belong to the network. 10.20.77.130/21 has 21 network bits and 32 - 21 = 11 host bits.', 'The mask says the same in another form: 1 for each network bit and 0 for each host bit. For /21 the third byte is 11111000 = 248, so the mask is 255.255.248.0. The AND of address and mask sets all host bits to 0 and gives the network address.'], pic: r`   77 in the third byte     0 1 0 0 1 1 0 1
   mask 248                 1 1 1 1 1 0 0 0
   AND                      0 1 0 0 1 0 0 0  = 72

   network address          10.20.72.0` },
    { h: 'First address, last address, hosts', p: ['If all host bits are 0, the address means the network itself. If all are 1, it is the broadcast address, which means everybody in this network. So 2³²⁻ᵖ - 2 addresses are left for hosts.', 'The quick way: in the byte where the prefix ends, the block size is 256 minus the mask. Here this is 256 - 248 = 8. Blocks begin at multiples of 8, so 77 lies in the block from 72 to 79. The network is 10.20.72.0, the broadcast address is 10.20.79.255, and there is room for 2¹¹ - 2 = 2046 hosts.'], code: r`p = 21
a = 0
for byte in [10, 20, 77, 130]:
    a = a * 256 + byte
mask = (2 ** p - 1) << (32 - p)
net = a & mask
last = net + 2 ** (32 - p) - 1
def show(x):
    return '.'.join(str(x >> s & 255) for s in (24, 16, 8, 0))
print(show(mask), show(net), show(last))
print(last - net - 1)`, lang: 'py', out: '255.255.248.0 10.20.72.0 10.20.79.255\n2046\n' },
    { h: 'Dividing a block', p: ['A company has 200.1.1.0/24 and needs networks for 100, 50 and 20 computers. 100 hosts need 7 host bits, because 2⁷ - 2 = 126. 50 hosts need 6 bits (62), and 20 hosts need 5 bits (30).', 'A block of size 2ʰ must begin at a multiple of 2ʰ, because its h host bits start with zeros. If we place the largest block first, this always fits. The result is 200.1.1.0/25, 200.1.1.128/26 and 200.1.1.192/27. The addresses from 200.1.1.224 on are still free.'], pic: r`   0              128       192    224   256
   |   /25        |   /26   | /27  | free |
     100 hosts      50        20` },
    { h: 'Joining blocks', p: ['The opposite is called aggregation. Four neighbouring /24 blocks have 4 × 256 = 1024 = 2¹⁰ addresses, so together they can be one /22. Then other routers need only one row.', 'The first block must begin at a multiple of 4 in the third byte. 200.10.4.0/24 to 200.10.7.0/24 can be written as 200.10.4.0/22. But the blocks from 200.10.5.0 to 200.10.8.0 have no common prefix of 22 bits. 5 is 00000101 and 8 is 00001000, and these differ already in the fifth bit.'] },
    { h: 'The longest match wins', p: ['Several rows of a routing table can fit the same address. The router takes the row with the longest prefix, because it describes the smallest network and is the most exact. The order of the rows does not matter. So a large block can have one row, and an exception inside it a second one.', 'Example rows: 10.0.0.0/8 to A, 10.1.0.0/16 to B, 10.1.4.0/22 to C, and 0.0.0.0/0 to D. The last one is the default way and fits every address. The /22 covers 10.1.4.0 to 10.1.7.255. A packet for 10.1.6.9 goes to C. 10.1.9.5 goes to B, 10.2.0.1 to A, and 11.0.0.1 to D.'] },
    { h: 'Private addresses and NAT', p: ['There are fewer IPv4 addresses than devices. So three ranges are private: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Everybody may use them inside a home or a company, but routers in the Internet do not forward them.', 'At the border a NAT router replaces the private source address by its own public one. To know where the answers belong, it chooses a port number for each connection and keeps a table: outer port, inner address, inner port. When an answer comes to this port, it writes the inner address and port back. So many devices can share one public address.'] },
  ],
  words: [['prefix', 'the common first bits of a network'], ['host', 'a computer in the network'], ['/p', 'the first p bits are the network'], ['mask', '1 for network bits, 0 for host bits'], ['broadcast address', 'all host bits are 1'], ['aggregation', 'joining neighbouring blocks into one row'], ['longest match', 'the row with the most fitting bits wins'], ['NAT', 'replaces private addresses by a public one']],
  ask: [['How many hosts fit into a /28?', '2⁴ - 2 = 14.'], ['What is the network address of 192.168.1.100/28?', 'The block size is 16, and 6 × 16 = 96. So 192.168.1.96.'], ['The rows 10.0.0.0/8 and 10.1.0.0/16 both fit. Which one is used?', '10.1.0.0/16, because its prefix is longer.']],
},
};
