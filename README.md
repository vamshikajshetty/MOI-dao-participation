# Participation-Based DAO using MOI

## Problem

In most DAOs, voting power depends on how many tokens a user owns. This makes the system unfair because users with more money can dominate decisions. It also reduces active participation from the community.

## Solution

In this project, I built a DAO where governance is based on participation instead of tokens. Users gain reputation by interacting with the system, and their influence grows as they contribute more.

## Tech Stack

- MOI Protocol
- Cocolang (for smart contract)
- js-moi-sdk
- Node.js

## Smart Contract Logic

The DAO logic is implemented using Cocolang. It includes:

- Join → initializes a user in the DAO  
- CreateProposal → increases user reputation  
- VoteFor / VoteAgainst → increases both votes and reputation  

The idea is simple: more activity leads to higher reputation, and reputation represents influence.

## How to Run

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/MOI-dao-participation.git
cd moi-dao
npm install
