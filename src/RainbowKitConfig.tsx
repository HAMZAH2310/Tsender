"use client"

import {getDefaultConfig} from "@rainbow-me/rainbowkit";
import { coinbaseWallet, metaMaskWallet, walletConnectWallet } from '@rainbow-me/rainbowkit/wallets';
import { anvil, zksync } from "wagmi/chains";


export default getDefaultConfig({
  appName: "TSender",
  projectId:process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID!,
  chains: [anvil, zksync],
  wallets: [{
    groupName: 'Popular',
    wallets:[
      metaMaskWallet,
      coinbaseWallet,
      walletConnectWallet
    ],
  }],
  ssr: false,
})