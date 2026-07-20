import { useEffect, useState } from 'react';
import API from './api';
import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Feed from './components/Feed';
import Inbox from './components/Inbox';
import MessageModal from './components/MessageModal';
import ItemDetailModal from './components/ItemDetailModal';
import UserProfile from './components/UserProfile';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [page, setPage] = useState(1);
  const limit = 6;

  const [items, setItems] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [darkMode, setDarkMode] = useState(true);
  const [user, setUser] = useState(null);
  const [view, setView] = useState('feed');
  
  // Search, Filter, Sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newStatus, setNewStatus] = useState('lost');
  const [newLocation, setNewLocation] = useState('');
  const [newImage, setNewImage] = useState(null);
  const [newContactEmail, setNewContactEmail] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [activeItem, setActiveItem] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Fetch items
  useEffect(() => {
    if (user) {
      fetchItems();
    }
  }, [user]);

  // Fetch messages when in inbox view
  useEffect(() => {
    if (user && view === 'inbox') {
      fetchMessages();
    }
  }, [view, user]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/items?page=1&limit=1000`); // Get all items for local filtering
      setAllItems(res.data.items);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load items!');
    } finally {
      setLoading(false);
    }
  };

  // Filter, sort, and paginate items
  useEffect(() => {
    let processedItems = [...allItems];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      processedItems = processedItems.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      processedItems = processedItems.filter(item => item.status === filterStatus);
    }

    // Sorting
    switch (sortBy) {
      case 'date-asc':
        processedItems.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'date-desc':
        processedItems.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'title-asc':
        processedItems.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'title-desc':
        processedItems.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    // Pagination
    const totalItems = processedItems.length;
    const newTotalPages = Math.ceil(totalItems / limit);
    setTotalPages(newTotalPages || 1);

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedItems = processedItems.slice(startIndex, endIndex);

    setItems(paginatedItems);
  }, [allItems, searchQuery, filterStatus, sortBy, page, limit]);

  // Reset to page 1 when filters/sort change
  useEffect(() => {
    setPage(1);
  }, [searchQuery, filterStatus, sortBy]);

  const fetchMessages = async () => {
    try {
      const res = await API.get('/messages');
      setMessages(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load messages!');
    }
  };

  // Auth handlers
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      setEmail('');
      setPassword('');
      toast.success('Welcome back! 🎉');
    } catch {
      toast.error('Login failed! Check credentials!');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', { name, email, password, phone });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      setName('');
      setEmail('');
      setPassword('');
      setPhone('');
      toast.success('Account created successfully! 🎊');
    } catch {
      toast.error('Registration failed!');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setView('feed');
    toast.info('Logged out successfully!');
  };

  // Post item
  const handlePostItem = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', newTitle);
      formData.append('description', newDescription);
      formData.append('category', newCategory);
      formData.append('status', newStatus);
      formData.append('location', newLocation);
      formData.append('contactEmail', newContactEmail);
      formData.append('contactPhone', newContactPhone);
      if (newImage) formData.append('image', newImage);

      await API.post('/items', formData);

      // Reset form
      setNewTitle('');
      setNewDescription('');
      setNewCategory('');
      setNewStatus('lost');
      setNewLocation('');
      setNewImage(null);
      setNewContactEmail('');
      setNewContactPhone('');

      // Refresh items
      fetchItems();
      toast.success('Item posted successfully! ✨');
    } catch (err) {
      console.error(err);
      toast.error('Failed to post item!');
    }
  };

  // Message handlers
  const handleSendMessage = async () => {
    try {
      await API.post(`/messages/${activeItem}`, { message: messageText });
      setMessageText('');
      setActiveItem(null);
      fetchMessages();
      toast.success('Message sent successfully! 💬');
    } catch (err) {
      console.error(err);
      toast.error('Failed to send message!');
    }
  };

  // Item handlers
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await API.delete(`/items/${id}`);
      fetchItems();
      toast.success('Item deleted!');
    } catch {
      toast.error('Failed to delete item!');
    }
  };

  const handleMarkReturned = async (id) => {
    try {
      const res = await API.put(`/items/${id}`, { status: 'returned' });
      setAllItems(prev => prev.map(item => item._id === id ? res.data : item));
      toast.success('Item marked as returned! ✅');
    } catch {
      toast.error('Failed to update item!');
    }
  };

  // Auth screen
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 p-4">
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        </div>
        {isRegister ? (
          <RegisterForm
            name={name} setName={setName}
            email={email} setEmail={setEmail}
            password={password} setPassword={setPassword}
            phone={phone} setPhone={setPhone}
            onSubmit={handleRegister}
            switchToLogin={() => setIsRegister(false)}
          />
        ) : (
          <LoginForm
            email={email} setEmail={setEmail}
            password={password} setPassword={setPassword}
            onSubmit={handleLogin}
            switchToRegister={() => setIsRegister(true)}
          />
        )}
        <ToastContainer position="bottom-right" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-white p-4 md:p-8">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {view === 'inbox' ? (
          <Inbox
            messages={messages}
            onBack={() => setView('feed')}
          />
        ) : view === 'profile' ? (
          <UserProfile
            user={user}
            items={allItems}
            messages={messages}
            onBack={() => setView('feed')}
            onLogout={handleLogout}
            onMarkReturned={handleMarkReturned}
            onDelete={handleDelete}
          />
        ) : (
          <>
            <Navbar
              user={user}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              handleLogout={handleLogout}
              setView={setView}
            />
            {loading ? (
              <div className="flex flex-col justify-center items-center py-20">
                <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-blue-500 mb-4"></div>
                <p className="text-lg text-gray-600 dark:text-gray-400">Loading items...</p>
              </div>
            ) : (
              <Feed
                items={items}
                page={page}
                totalPages={totalPages}
                user={user}
                onPageChange={setPage}
                newTitle={newTitle} setNewTitle={setNewTitle}
                newDescription={newDescription} setNewDescription={setNewDescription}
                newCategory={newCategory} setNewCategory={setNewCategory}
                newStatus={newStatus} setNewStatus={setNewStatus}
                newLocation={newLocation} setNewLocation={setNewLocation}
                newImage={newImage} setNewImage={setNewImage}
                newContactEmail={newContactEmail} setNewContactEmail={setNewContactEmail}
                newContactPhone={newContactPhone} setNewContactPhone={setNewContactPhone}
                onPostItem={handlePostItem}
                onContact={setActiveItem}
                onDelete={handleDelete}
                onMarkReturned={handleMarkReturned}
                onViewDetails={setSelectedItem}
                searchQuery={searchQuery} setSearchQuery={setSearchQuery}
                filterStatus={filterStatus} setFilterStatus={setFilterStatus}
                sortBy={sortBy} setSortBy={setSortBy}
              />
            )}
          </>
        )}
        <MessageModal
          activeItem={activeItem}
          messageText={messageText}
          setMessageText={setMessageText}
          onSend={handleSendMessage}
          onClose={() => {
            setActiveItem(null);
            setMessageText('');
          }}
        />
        <ItemDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onContact={setActiveItem}
          isOwner={selectedItem && String(selectedItem.postedBy?._id || selectedItem.postedBy) === String(user?.id)}
          onDelete={handleDelete}
          onMarkReturned={handleMarkReturned}
        />
      </div>
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;
