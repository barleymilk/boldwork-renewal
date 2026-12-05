import Cookies from 'js-cookie';
import { previewMode } from './preview/config';
import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Navigation from "./components/Navigation.js";
import Main from "./pages/Main.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import SignupComplete from "./pages/SignupComplete";
import UploadCallSelect from "./pages/UploadCallSelect";
import UploadCallExisting from "./pages/UploadCallExisting";
import UploadCall from "./pages/UploadCall";
import CheckCall from "./pages/CheckCall";
import CustomerInfo from "./pages/CustomerInfo";
import CustomerInfoDetail from "./pages/CustomerInfoDetail";
import MyPage from "./pages/MyPage";
import Analysis from "./pages/Analysis";
import Loading from "./pages/Loading";
//import TestComponents from "./styledTest.js";
import NaverCallback from "./pages/SocialLoginNaverCallback.jsx";

function App() {
  // get access token from cookie
  const tokenCookie = document.cookie
  .split('; ')
  .find(row => row.startsWith('access_token='));

  // check if access token is present
  const [isLoggedIn, setIsLoggedIn] = useState(!!tokenCookie);

  const canViewPages = isLoggedIn || previewMode;

  const handleLogin = () => {
    setIsLoggedIn(true);
  };
  const handleLogout = () => {
    try {
      Cookies.remove('access_token');
      // Remove Naver access token
      //Cookies.remove("com.naver.nid.access_token");
      setIsLoggedIn(false);
      console.log('Logout successful');

      // force refresh to reflect removal of access token cookie
      window.location.reload(false);
    } catch (error) {
      console.error('Logout failed', error);
    }
    
    /*
    axios.get('http://localhost:8000/logout', {
      headers: {
        'Accept': 'application/json',
      },
    })
    .then((response) => {
      console.log('Logout successful', response.data);

      // Delete access token cookie
      Cookies.remove('access_token');
      setIsLoggedIn(false);
  
      //<Navigate to="/login" />
    })
    .catch((error) => {
      console.error('Logout failed', error);
    });
    */
  };

  return (
    <>
      <BrowserRouter>
        <Navigation isLoggedIn={canViewPages} onLogout={handleLogout} />
        {previewMode && (
          <div role="status" style={{ position: 'fixed', bottom: 12, right: 12, zIndex: 11000,
            padding: '6px 12px', background: '#333', color: '#fff', borderRadius: 6, fontSize: 12 }}>
            화면 미리보기 · 샘플 데이터 · 저장 불가
          </div>
        )}
        <Routes>
          <Route exact path="/" element={<Main />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/naver-login" element={<NaverCallback onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignUp />} />
            <Route path="complete" element={<SignupComplete />} />
          <Route path="/upload">
              <Route path="customer" element={canViewPages ? <UploadCallSelect /> : <Navigate to="/login" /> } />
              <Route path="customer/existing" element={canViewPages ? <UploadCallExisting /> : <Navigate to="/login" />} />
              <Route index element={canViewPages ? <UploadCall /> : <Navigate to="/login" />} />
              <Route path="analysis" element={previewMode ? <Navigate to="/check/1" replace /> : isLoggedIn ? <Analysis /> : <Navigate to="/login" />} />
              <Route path="loading" element={canViewPages ? <Loading /> : <Navigate to="/login" />} />
          </Route>
          <Route path="check">
            <Route index element={canViewPages ? <CheckCall /> : <Navigate to="/login" />} />
            <Route path=":id" element={canViewPages ? <Analysis /> : <Navigate to="/login" />} />
          </Route>
          <Route path="info">
            <Route index element={canViewPages ? <CustomerInfo /> : <Navigate to="/login" />} />
            <Route path=":id" element={canViewPages ? <CustomerInfoDetail /> : <Navigate to="/login" />} />
          </Route>
          <Route path="mypage" element={canViewPages ? <MyPage /> : <Navigate to="/login" />} />
          {/*<Route path="/test_components" element={<TestComponents />} />*/}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
