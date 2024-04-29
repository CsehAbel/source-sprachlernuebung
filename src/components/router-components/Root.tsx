import React from "react";
import { Outlet, NavLink } from "react-router-dom";
//import amplify auth
import type { WithAuthenticatorProps } from '@aws-amplify/ui-react';
import { withAuthenticator } from '@aws-amplify/ui-react';
//import ui style
import "@aws-amplify/ui-react/styles.css";

import { Amplify } from 'aws-amplify';

//amplify gen 2 Auth configuration
Amplify.configure({
  Auth: {
    Cognito: {
      //  Amazon Cognito User Pool ID
      userPoolId: 'eu-central-1_GS0ddbdbU',
      // OPTIONAL - Amazon Cognito Web Client ID (26-char alphanumeric string)
      userPoolClientId: '763eu75r5rrdjutimhki4rujnb',
      loginWith: {
        // OPTIONAL - Hosted UI configuration
        oauth: {
          domain: 'cloud-sprachlernuebung',
          scopes: [
            'phone',
            'email',
            'profile',
            'openid',
            'aws.cognito.signin.user.admin'
          ],
          redirectSignIn: ['http://localhost:3000/'],
          redirectSignOut: ['http://localhost:3000/'],
          responseType: 'code' // or 'token', note that REFRESH token will only be generated when the responseType is code
        }
      }
    }
  }
});

const Root = ({ signOut, user }: WithAuthenticatorProps) => {
  return (
    <div id="root-container">
      <>
        <h1>Hello {user?.username}</h1>
        <button onClick={signOut}>Sign out</button>
      </>
      {/*Innerhalb NavLink können wir auch Remix Form (nicht standard HTML form) platzieren der dann Client-Seitige Routing durchführt */}
      <nav>
        <NavLink
          to="contact"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          Bewerbungsgespraech
        </NavLink>
        |
        <NavLink
          to="dashboard"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          Zertifikatserneuerung
        </NavLink>
        |
        <NavLink
          to="Z10e9A9f3"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          ZertifikatserneuerungerinnerungsAnwendungsfall
        </NavLink>
        |
        <NavLink
          to="sectionT_1"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          sectionT_1
        </NavLink>
        |
        <NavLink
          to="sectionT_2"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          sectionT_2
        </NavLink>
        |
        <NavLink
          to="sectionT_3"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          sectionT_3
        </NavLink>
        |
        <NavLink
          to="sectionLinux"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          sectionLinux
        </NavLink>
        |
        <NavLink
          to="transcription"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
        >
          transcription
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
};

export default withAuthenticator(Root);
