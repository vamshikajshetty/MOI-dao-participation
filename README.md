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
git clone https://github.com/vamshikajshetty/MOI-dao-participation.git
cd moi-dao
npm install
```
Deploy the contract:
```bash
node scripts/deploy.js
```
Interact with the contract:
```bash
node scripts/interact.js
```
## Demo Video
https://youtu.be/dUa2Y6sx8lA

Demo Output:
https://github.com/vamshikajshetty/MOI-dao-participation/blob/main/Screenshot%202026-04-12%20121757.png

Key Idea

Instead of using tokens, this DAO uses participation as the basis for decision-making. Users who contribute more have more influence.

Use Cases
Student governance systems
Community-driven platforms
Open-source project management
General DAO applications
Conclusion

This project demonstrates a practical approach to make DAO governance more fair by rewarding participation instead of wealth.





