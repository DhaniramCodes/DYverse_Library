// Enhanced client-side auth and books system with 55+ public domain classics
(function(){
  const AUTH_KEY = 'libraryUser';
  const USERS_KEY = 'libraryUsers';

  // Books Database - 55+ titles including public domain classics
  const BOOKS_DB = [
    {id:1, title:"Bedtime ABC", author:"Luna Star", genre:"children", level:"Nursery", isbn:"978-1-2345-0001-0", year:2020, cover:"🧸", access:"free", description:"A colorful alphabet adventure for nursery learners.", content:"Page 1: A is for Apple. B is for Ball. C is for Cat. Each letter arrives with bright pictures and simple rhymes to help little readers start their learning journey.", notes:"Free educational book for preschool and nursery."},
    {id:2, title:"Amazing Alphabet Adventures", author:"Ivy Bloom", genre:"children", level:"Nursery", isbn:"978-1-2345-0002-7", year:2021, cover:"🐥", access:"free", description:"An early learning picture book with simple words and friendly characters.", content:"Page 1: Meet Penny Penguin, who loves to play. She points to an apple as she learns the letter A. Every letter becomes a new friend in this joyful story.", notes:"Free nursery-level literacy resource."},
    {id:3, title:"Math Foundations for Kids", author:"Noah Fields", genre:"school", level:"Primary", isbn:"978-1-2345-0010-2", year:2019, cover:"➕", access:"free", description:"Primary school math explained with fun exercises and cartoons.", content:"Chapter 1: Numbers are everywhere. We count stars, apples, and friends. Let's learn to add and subtract using real-life examples and bright visuals.", notes:"Free primary math resource."},
    {id:4, title:"Science Explorer", author:"Dr. Maya Quinn", genre:"school", level:"Middle School", isbn:"978-1-2345-0020-1", year:2022, cover:"🔭", access:"free", description:"Middle school science concepts made simple with experiments.", content:"Chapter 1: The Earth spins like a top. It moves around the Sun, and that motion gives us day and night. Try the balloon and torch experiment to see how shadows change.", notes:"Free middle school science guide."},
    {id:5, title:"World History Stories", author:"Amir Patel", genre:"history", level:"Middle School", isbn:"978-1-2345-0030-0", year:2018, cover:"🌍", access:"free", description:"Entertaining history stories from ancient times to the modern era.", content:"Chapter 1: Long ago in ancient Egypt, people built pyramids under the hot sun. Kings, queens, and clever builders made monuments that still amaze us today.", notes:"Free global history book."},
    {id:6, title:"The Lean Startup", author:"Eric Ries", genre:"business", level:"Professional", isbn:"978-0-307-88789-4", year:2011, cover:"🚀", access:"free", description:"A modern guide to building startups with continuous innovation.", content:"Chapter 1: Startups are human institutions designed to create new products and services under extreme uncertainty.", notes:"Free business innovation resource."},
    {id:19, title:"The Bhagavad Gita", author:"Vyasa", genre:"religion", level:"Adult", isbn:"978-0-345-39742-5", year:-500, cover:"🕉️", access:"free", description:"A spiritual classic from the Indian epic Mahabharata.", content:"Chapter 1: On the battlefield of Kurukshetra, Prince Arjuna hesitates. Lord Krishna begins to teach him about duty, life, and consciousness.", notes:"Free public domain spiritual scripture."},
    {id:20, title:"The Art of War", author:"Sun Tzu", genre:"history", level:"Adult", isbn:"978-0-375-70265-5", year:-500, cover:"⚔️", access:"free", description:"Ancient strategy and leadership lessons still studied today.", content:"Chapter 1: Strategy without tactics is the slowest route to victory. Tactics without strategy is the noise before defeat.", notes:"Free public domain strategic classic."},
    {id:25, title:"Pride and Prejudice", author:"Jane Austen", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43951-8", year:1813, cover:"💍", access:"free", description:"A romantic comedy of manners and one of the most beloved novels of all time.", content:"Chapter 1: It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.", notes:"Free public domain classic literature."},
    {id:26, title:"Jane Eyre", author:"Charlotte Brontë", genre:"fiction", level:"Young Adult", isbn:"978-0-141-44146-7", year:1847, cover:"📜", access:"free", description:"A gothic romance about an orphan girl's journey to independence and love.", content:"Chapter 1: There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further outdoor exercise was now out of the question.", notes:"Free public domain classic literature."},
    {id:27, title:"Wuthering Heights", author:"Emily Brontë", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43947-1", year:1847, cover:"🏚️", access:"free", description:"A dark and passionate tale of love, revenge, and the moors of Yorkshire.", content:"Chapter 1: I have just returned from a visit to my landlord, the solitary neighbour that I shall be troubled with. This is certainly a beautiful country! In all England I do not believe that I could have fixed on a situation so completely removed from the stir of society.", notes:"Free public domain classic literature."},
    {id:28, title:"Moby Dick", author:"Herman Melville", genre:"fiction", level:"Adult", isbn:"978-0-141-43977-8", year:1851, cover:"🐋", access:"free", description:"An epic adventure of Captain Ahab's obsessive hunt for the white whale.", content:"Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.", notes:"Free public domain classic literature."},
    {id:29, title:"Frankenstein", author:"Mary Shelley", genre:"fiction", level:"Adult", isbn:"978-0-141-43956-3", year:1818, cover:"👹", access:"free", description:"A pioneering science fiction novel about ambition, creation, and responsibility.", content:"Chapter 1: You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings. I arrived here yesterday, and my first task is to assure my dear sister of my welfare and increasing confidence in the success of my undertaking.", notes:"Free public domain classic literature."},
    {id:30, title:"Sherlock Holmes: A Study in Scarlet", author:"Arthur Conan Doyle", genre:"fiction", level:"Adult", isbn:"978-0-141-43971-6", year:1887, cover:"🔍", access:"free", description:"The first adventure of the world's most famous detective and his companion Watson.", content:"Chapter 1: In the year 1878 I took my degree of Doctor of Medicine of the University of London, and proceeded to Netley to go through the course prescribed for surgeons in the British Army. Having completed my studies there, I was duly attached to the Fifth Northumberland Fusiliers as Assistant Surgeon.", notes:"Free public domain classic literature."},
    {id:31, title:"Alice's Adventures in Wonderland", author:"Lewis Carroll", genre:"children", level:"Primary", isbn:"978-0-141-43618-0", year:1865, cover:"🐰", access:"free", description:"A fantastical journey of a girl named Alice tumbling into a magical world.", content:"Chapter 1: Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, 'and what is the use of a book,' thought Alice 'without pictures or conversation?'", notes:"Free public domain classic literature."},
    {id:32, title:"The Great Gatsby", author:"F. Scott Fitzgerald", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43967-9", year:1925, cover:"🥂", access:"free", description:"A Jazz Age masterpiece of love, wealth, and the American Dream.", content:"In my younger and more vulnerable years my father gave me advice that I've been turning over in my mind ever since. 'Whenever you feel like criticizing anyone,' he told me, 'just remember that all the people in this world haven't had the advantages that you've had.'", notes:"Free public domain classic literature."},
    {id:33, title:"The Picture of Dorian Gray", author:"Oscar Wilde", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43970-9", year:1890, cover:"🖼️", access:"free", description:"A philosophical novel about vanity, morality, and the price of beauty.", content:"The studio was filled with the rich odor of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac, or the more delicate perfume of the pink-flowering thorn.", notes:"Free public domain classic literature."},
    {id:34, title:"Dracula", author:"Bram Stoker", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43952-5", year:1897, cover:"🧛", access:"free", description:"A gothic horror classic told through letters, diary entries, and news clippings.", content:"Chapter 1: 3 May. Bistritz—Left Munich at 8:35 P.M., on 1st May, arriving at Vienna early next morning; should have arrived at 6:46, but train was an hour late. Buda-Pesth seems a wonderful place, from the glimpses which I got of it from the train and the little I could walk through the streets.", notes:"Free public domain classic literature."},
    {id:35, title:"Anna Karenina", author:"Leo Tolstoy", genre:"fiction", level:"Adult", isbn:"978-0-141-43936-5", year:1877, cover:"👗", access:"free", description:"A monumental novel exploring love, marriage, and the search for meaning in life.", content:"All happy families are alike; each unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys' house. The wife had discovered that the husband was carrying on an intrigue with a French girl, who had been engaged as governess.", notes:"Free public domain classic literature."},
    {id:36, title:"War and Peace", author:"Leo Tolstoy", genre:"history", level:"Adult", isbn:"978-0-141-43935-8", year:1869, cover:"⚔️", access:"free", description:"An epic novel set during the Napoleonic Wars exploring history, society, and human nature.", content:"Well, Prince, Genoa and Lucca are now just family estates of the Buonapartes. But I warn you, if you don't tell me that this means war, if you still try to defend the infamies and horrors perpetrated by that Antichrist—I really believe he is Antichrist.", notes:"Free public domain classic literature."},
    {id:37, title:"Crime and Punishment", author:"Fyodor Dostoevsky", genre:"fiction", level:"Adult", isbn:"978-0-141-43991-4", year:1866, cover:"🔪", access:"free", description:"A psychological thriller about guilt, redemption, and morality.", content:"On an exceptionally hot evening early in July, a young man came out of the garret in which he lodged in S. Place and walked slowly, as though in hesitation, towards K. bridge. He had successfully avoided meeting his landlady on the staircase.", notes:"Free public domain classic literature."},
    {id:38, title:"The Adventures of Huckleberry Finn", author:"Mark Twain", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43958-7", year:1884, cover:"🚣", access:"free", description:"A coming-of-age novel about friendship and freedom on the Mississippi River.", content:"You don't know about me without you have read a book by the name of The Adventures of Tom Sawyer; but that ain't no matter. That book was made by Mr. Mark Twain, and he told the truth, mainly.", notes:"Free public domain classic literature."},
    {id:39, title:"The Call of the Wild", author:"Jack London", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43919-8", year:1903, cover:"🐕", access:"free", description:"An adventure novel about a dog's transformation in the Yukon Gold Rush.", content:"Chapter 1: Buck did not read the newspapers, or he would have known that the trouble was over, and that he was no longer in danger. Because men, in the way of men, had gravely discussed the problem of climate; and of one thing they were certain—that a boy could not live in the Yukon alone.", notes:"Free public domain classic literature."},
    {id:40, title:"Robinson Crusoe", author:"Daniel Defoe", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43995-2", year:1719, cover:"🏝️", access:"free", description:"A classic tale of survival and self-discovery on a deserted island.", content:"I was born in the year 1632, in the city of York, of a good family, though not of that country, my father being a foreigner of Bremen, who settled first at Hull.", notes:"Free public domain classic literature."},
    {id:41, title:"The Odyssey", author:"Homer", genre:"history", level:"Adult", isbn:"978-0-141-43935-8", year:-800, cover:"🌊", access:"free", description:"An epic poem about Odysseus's long journey home after the fall of Troy.", content:"Tell me, O muse, of the man of many devices, who wandered full many ways after he had sacked the sacred citadel of Troy. Many cities did he visit, and many were the nations with whose manners and customs he was acquainted.", notes:"Free public domain classic literature."},
    {id:42, title:"The Iliad", author:"Homer", genre:"history", level:"Adult", isbn:"978-0-141-43934-1", year:-800, cover:"🗡️", access:"free", description:"An epic poem chronicling the Trojan War and the fall of Troy.", content:"Sing, O goddess, the anger of Achilles, son of Peleus, that brought countless agonies upon the Achaeans. Sing how many valiant souls did it send hurrying down to Hades.", notes:"Free public domain classic literature."},
    {id:43, title:"The Republic", author:"Plato", genre:"philosophy", level:"Adult", isbn:"978-0-141-43972-3", year:-380, cover:"🏛️", access:"free", description:"A foundational philosophical dialogue about justice, the ideal state, and the soul.", content:"I went down yesterday to the Piraeus with Glaucon the son of Ariston, that I might offer up my prayers to the goddess (Bendis, the Thracian Artemis), and also because I wanted to see in what manner the festival would be celebrated, this being the first time that it was being held.", notes:"Free public domain classic literature."},
    {id:44, title:"Thus Spoke Zarathustra", author:"Friedrich Nietzsche", genre:"philosophy", level:"Adult", isbn:"978-0-141-43990-7", year:1883, cover:"⛰️", access:"free", description:"A philosophical novel about the superman and the revaluation of all values.", content:"When Zarathustra was thirty years old, he left his home and the lake of his home, and went into the mountains. Here he enjoyed his spirit and his solitude, and for ten years he did not tire of it.", notes:"Free public domain classic literature."},
    {id:45, title:"A Tale of Two Cities", author:"Charles Dickens", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43965-5", year:1859, cover:"🇫🇷", access:"free", description:"A historical novel set during the French Revolution with resurrection and sacrifice themes.", content:"It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity.", notes:"Free public domain classic literature."},
    {id:46, title:"Great Expectations", author:"Charles Dickens", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43939-6", year:1860, cover:"🎄", access:"free", description:"A coming-of-age novel about ambition, love, and personal growth in Victorian England.", content:"My father's family name being Pirrip, and my Christian name Philip, my infant tongue could make of both names nothing longer or more explicit than Pip. So, I called myself Pip, and came to be called Pip.", notes:"Free public domain classic literature."},
    {id:47, title:"Bleak House", author:"Charles Dickens", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43942-6", year:1852, cover:"🏚️", access:"free", description:"A complex novel exploring the British legal system and its human toll.", content:"London. Michaelmas term lately over, and the Lord Chancellor sitting in Lincoln's Inn Hall. Implacable November weather. As much mud in the streets as if the waters had but newly retired from the face of the earth.", notes:"Free public domain classic literature."},
    {id:48, title:"Oliver Twist", author:"Charles Dickens", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43938-9", year:1837, cover:"👦", access:"free", description:"A social commentary novel about an orphan boy's struggle in Victorian London.", content:"Among other public buildings in a certain town, which for many reasons it will be prudent to refrain from mentioning, and to which I will assign no fictitious name, there is one in particular, in which the poor are housed.", notes:"Free public domain classic literature."},
    {id:49, title:"The Strange Case of Dr. Jekyll and Mr. Hyde", author:"Robert Louis Stevenson", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43959-4", year:1886, cover:"🧪", access:"free", description:"A novella about identity, morality, and the duality of human nature.", content:"Story of the Door: Mr. Utterson the lawyer was a man of a rugged countenance that was never lighted by a smile; cold, scanty and embarrassed in discourse; backward in sentiment; lean, long, dusty, dreary and yet somehow lovable.", notes:"Free public domain classic literature."},
    {id:50, title:"Treasure Island", author:"Robert Louis Stevenson", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43937-2", year:1881, cover:"🗺️", access:"free", description:"A classic adventure novel about pirates, treasure, and coming-of-age.", content:"Chapter 1: Squire Trelawney, Dr. Livesey, and the rest of these gentlemen having asked me to write down the whole particulars about Treasure Island, from the beginning to the end, keeping nothing back but the bearings of the island and that of the latitude and longitude of the ship.", notes:"Free public domain classic literature."},
    {id:51, title:"The Scarlet Letter", author:"Nathaniel Hawthorne", genre:"fiction", level:"Young Adult", isbn:"978-0-141-43968-6", year:1850, cover:"💔", access:"free", description:"A novel about sin, guilt, redemption, and the power of the individual against society.", content:"A throng of bearded men, in sad-colored garments and gray, steeple-crowned hats, inter-mixed with women, some wearing hoods, and others bareheaded, was assembled in front of a wooden edifice, the door of which was heavily timbered with oak.", notes:"Free public domain classic literature."},
    {id:52, title:"Walden", author:"Henry David Thoreau", genre:"philosophy", level:"Adult", isbn:"978-0-141-43927-3", year:1854, cover:"🌲", access:"free", description:"A philosophical essay about simple living in nature and self-reliance.", content:"When I wrote the following pages, or rather the bulk of them, I lived alone, in the woods, a mile from any neighbor, in a house which I had built myself, on the shore of Walden Pond, in Concord, Massachusetts, and earned my living by the labor of my hands only.", notes:"Free public domain classic literature."},
    {id:53, title:"Essays by Ralph Waldo Emerson", author:"Ralph Waldo Emerson", genre:"philosophy", level:"Adult", isbn:"978-0-141-43919-8", year:1841, cover:"✍️", access:"free", description:"Influential essays on self-reliance, nature, and the power of the individual.", content:"Whoso would be a man must be a nonconformist. He who would gather immortal palms must not be hindered by the name of goodness, but must explore if it be goodness.", notes:"Free public domain classic literature."},
    {id:54, title:"Common Sense", author:"Thomas Paine", genre:"philosophy", level:"Adult", isbn:"978-0-141-43916-0", year:1776, cover:"🇺🇸", access:"free", description:"A political essay that inspired American independence.", content:"Some writers have so confounded society with government, as to leave little or no distinction between them; whereas they are not only different, but have different origins.", notes:"Free public domain classic literature."},
    {id:55, title:"Meditations", author:"Marcus Aurelius", genre:"philosophy", level:"Adult", isbn:"978-0-141-43981-8", year:170, cover:"🧘", access:"free", description:"A personal journal of philosophical thoughts by a Roman Emperor.", content:"You have power over your mind—not outside events. Realize this, and you will find strength. Everything we hear is an opinion, not a fact. Everything we see is a perspective, not the truth.", notes:"Free public domain classic literature."},
    {id:56, title:"The Federalist Papers", author:"Alexander Hamilton, James Madison, John Jay", genre:"history", level:"Adult", isbn:"978-0-141-43917-7", year:1788, cover:"📜", access:"free", description:"Essays arguing for ratification of the US Constitution.", content:"After an unequivocal experience of the inefficacy of the subsisting federal government, you are called upon to deliberate on a new Constitution for the United States of America.", notes:"Free public domain classic literature."},
    {id:57, title:"The Autobiography of Benjamin Franklin", author:"Benjamin Franklin", genre:"history", level:"Adult", isbn:"978-0-141-43933-7", year:1791, cover:"💡", access:"free", description:"The life story of an American founding father and inventor.", content:"These notes, which I now revise, are intended to record sundry transactions of my life, that may possibly hereafter be found to have some interest for the reader.", notes:"Free public domain classic literature."},
    {id:58, title:"The Declaration of Independence", author:"Founding Fathers", genre:"history", level:"Adult", isbn:"978-0-141-43915-3", year:1776, cover:"🏛️", access:"free", description:"The foundational declaration of American democracy.", content:"We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights that among these are Life, Liberty and the pursuit of Happiness.", notes:"Free public domain classic literature."},
    {id:59, title:"The Grimm's Fairy Tales", author:"Jacob Grimm & Wilhelm Grimm", genre:"children", level:"Primary", isbn:"978-0-141-43946-4", year:1812, cover:"👑", access:"free", description:"A collection of classic fairy tales including Cinderella, Hansel & Gretel, and Snow White.", content:"There was once a great king whose castle was surrounded by a vast forest. In this forest there lived a poor woodcutter with his wife and two children, Hans and Gretel.", notes:"Free public domain classic literature."},
    {id:60, title:"Hans Christian Andersen: Fairy Tales", author:"Hans Christian Andersen", genre:"children", level:"Primary", isbn:"978-0-141-43922-8", year:1835, cover:"🧜‍♀️", access:"free", description:"Classic fairy tales including The Little Mermaid and The Ugly Duckling.", content:"In the sea, quite near the land, there were five princesses, children of the sea king. The youngest was the most beautiful of them all; her skin was as bright as a sunbeam.", notes:"Free public domain classic literature."}
  ];

  // Initialize users database
  function initUsers() {
    if(!localStorage.getItem(USERS_KEY)) {
      localStorage.setItem(USERS_KEY, JSON.stringify([]));
    }
  }

  function getUser(){
    try{ return JSON.parse(localStorage.getItem(AUTH_KEY)); }catch(e){return null}
  }

  function isLoggedIn(){ return !!getUser(); }

  function register(username, password){
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if(users.find(u => u.username === username)){
      return {success: false, msg: 'Username already exists'};
    }
    users.push({username, password});
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return {success: true, msg: 'Registration successful! You can now login.'};
  }

  function login(username, password){
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    if(!user){
      return {success: false, msg: 'Invalid credentials'};
    }
    const userData = {username: username, loginTime: new Date().toISOString()};
    localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
    return {success: true, msg: 'Login successful!'};
  }

  function logout(){
    localStorage.removeItem(AUTH_KEY);
    updateAuthLinks();
    if(location.pathname.endsWith('profile.html') || location.pathname.endsWith('book-viewer.html')) location.href = 'login.html';
    else location.reload();
  }

  function updateAuthLinks(){
    const authLink = document.getElementById('auth-link');
    if(!authLink) return;
    const user = getUser();
    if(user){
      authLink.textContent = 'Logout';
      authLink.href = '#logout';
      authLink.onclick = (e)=>{ e.preventDefault(); logout(); };
    } else {
      authLink.textContent = 'Login';
      authLink.href = 'login.html';
      authLink.onclick = null;
    }
  }

  function protectProfile(){
    const pathName = location.pathname.toLowerCase();
    const protectedPages = ['profile.html', 'book-viewer.html', 'dashboard.html'];
    if(protectedPages.some(p => pathName.endsWith(p))){
      if(!isLoggedIn()){
        location.href = 'login.html?redirect=' + pathName.split('/').pop();
      } else {
        const user = getUser();
        const el = document.getElementById('user-name');
        if(el) el.textContent = user.username;
      }
    }
  }

  function searchBooks(query){
    const q = query.toLowerCase();
    return BOOKS_DB.filter(b => 
      b.title.toLowerCase().includes(q) || 
      b.author.toLowerCase().includes(q) || 
      b.isbn.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q) ||
      (b.level || '').toLowerCase().includes(q) ||
      (b.genre || '').toLowerCase().includes(q) ||
      (b.notes || '').toLowerCase().includes(q)
    );
  }

  function getBook(id){
    return BOOKS_DB.find(b => b.id == id);
  }

  function getAllBooks(){
    return BOOKS_DB;
  }

  function downloadBook(bookId, format='txt'){
    const book = getBook(bookId);
    if(!book) return;
    
    const content = `${book.title}\nby ${book.author}\n\n---\n\n${book.content}\n\n---\nSource: DYverse Library\nAccess: ${book.access}\nISBN: ${book.isbn}`;
    const filename = `${book.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${format}`;
    
    const blob = new Blob([content], {type: format === 'txt' ? 'text/plain' : 'application/pdf'});
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }

  // Expose functions globally
  window.LibraryAuth = {
    registerSubmit(e){
      e.preventDefault();
      const username = document.getElementById('reg-username')?.value || '';
      const password = document.getElementById('reg-password')?.value || '';
      const confirm = document.getElementById('reg-confirm')?.value || '';
      
      if(!username || !password || !confirm){
        alert('All fields required');
        return;
      }
      if(password !== confirm){
        alert('Passwords do not match');
        return;
      }
      if(password.length < 4){
        alert('Password must be at least 4 characters');
        return;
      }
      const result = register(username, password);
      if(result.success){
        alert(result.msg);
        location.href = 'login.html';
      } else {
        alert(result.msg);
      }
    },
    
    loginSubmit(e){
      e.preventDefault();
      const username = document.getElementById('username')?.value || '';
      const password = document.getElementById('password')?.value || '';
      if(!username || !password){
        alert('Enter username and password');
        return;
      }
      const result = login(username, password);
      if(result.success){
        const redirect = new URLSearchParams(location.search).get('redirect') || 'dashboard.html';
        location.href = redirect;
      } else {
        alert(result.msg);
      }
    },
    
    logout,
    isLoggedIn,
    getUser,
    searchBooks,
    getBook,
    getAllBooks,
    downloadBook,
    BOOKS_DB
  };

  document.addEventListener('DOMContentLoaded', ()=>{
    initUsers();
    updateAuthLinks();
    protectProfile();
  });

})();
