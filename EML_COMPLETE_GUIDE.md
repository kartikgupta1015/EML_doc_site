# Extreme Multiplayer Lobby (EML) - Complete Documentation Guide

## Table of Contents

1. [Overview](#overview)
2. [Installation & Setup](#installation--setup)
3. [Prerequisites](#prerequisites)
4. [Configuration](#configuration)
5. [Features List](#features-list)
6. [Step-by-Step Setup Guide](#step-by-step-setup-guide)
7. [Core Systems](#core-systems)
8. [Blueprint Integration](#blueprint-integration)
9. [C++ Integration](#c-integration)
10. [Troubleshooting](#troubleshooting)
11. [Best Practices](#best-practices)

---

## Overview

**Extreme Multiplayer Lobby (EML)** is a comprehensive Multiplayer lobby system plugin for Unreal Engine 5.7 that provides:

- **Epic Online Services (EOS) Integration** - Full EOS support via EOSKit
- **Lobby Management** - Create, join, and manage Multiplayer sessions
- **Social Features** - Friends list, invites, presence, chat
- **Player Progression** - Achievements, stats, leaderboards
- **E-Commerce** - Store, offers, inventory management
- **Matchmaking** - Basic game matchmaking with retry logic
- **Character System** - Customizable lobby characters with emotes

### Plugin Information

- **Version**: 1.0
- **Engine Version**: 5.7.0
- **Created By**: AsRock Studios
- **Category**: Multiplayer
- **Platforms**: Win64, Mac, iOS, Android

---

## Installation & Setup

### Step 1: Plugin Installation

1. **Copy Plugin to Project**

   - Place the `Extreme Multiplayer lobby` folder in your project's `Plugins/` directory
   - Ensure the folder structure is: `YourProject/Plugins/Extreme Multiplayer lobby/`

2. **Enable Plugin**

   - Open your project in Unreal Editor
   - Go to **Edit → Plugins**
   - Search for "Extreme Multiplayer Lobby"
   - Check the **Enabled** checkbox
   - Click **Restart Now** when prompted

3. **Verify Installation**
   - After restart, check **Edit → Plugins** to confirm the plugin is enabled
   - You should see "Extreme Multiplayer Lobby" in the list

### Step 2: Dependencies

EML requires the following plugins (should auto-enable):

- ✅ **OnlineSubsystem** (Built-in)
- ✅ **OnlineSubsystemUtils** (Built-in)
- ✅ **EpicOnlineServices-Kit** (EOSKit) - Must be installed separately

**Important**: EML requires EOSKit to be properly configured with:

- Valid EOS credentials (Client ID, Client Secret, Product ID, etc.)
- EOS Platform initialized
- User logged in via EOS

---

## Prerequisites

### 1. Epic Online Services Setup

Before using EML, you must:

1. **Create EOS Application**

   - Go to [Epic Games Developer Portal](https://dev.epicgames.com/portal/)
   - Create a new product/application
   - Note down: **Client ID**, **Client Secret**, **Product ID**, **Sandbox ID**, **Deployment ID**

2. **Configure EOSKit**

   - Open **Project Settings → Plugins → EOS Kit**
   - Add an **Artifact** with your EOS credentials
   - Set **Default Artifact Name**
   - Enable **Overlay** if needed
   - Save settings

3. **Test EOS Login**
   - Ensure EOS login works in your project
   - User must be logged in before using EML features

### 2. Project Configuration

1. **DefaultEngine.ini Settings**

   ```ini
   [OnlineSubsystem]
   DefaultPlatformService=EOSKit

   [OnlineSubsystemEOSKit]
   bEnabled=true
   ```

2. **Game Mode Setup**
   - Create or use a Game Mode that inherits from your base Game Mode
   - Set **Game State Class** to `EML_LobbyGameState`
   - Set **Player Controller Class** to `EML_LobbyController`
   - Set **HUD Class** to `EML_LobbyHUD` (optional)

---

## Configuration

### 1. Lobby Controller Settings

In your `EML_LobbyController` Blueprint or C++ class, configure:

| Setting                             | Description                                                            | Default |
| ----------------------------------- | ---------------------------------------------------------------------- | ------- |
| **bShouldAdvertise**                | Should the session be advertised to other players                      | `true`  |
| **bUsesPresence**                   | Should the session use presence (allows friends to see you're in-game) | `true`  |
| **NumPublicConnections**            | Maximum number of public connections                                   | `4`     |
| **bAllowInvites**                   | Should invites be allowed                                              | `true`  |
| **bUseLobbiesVoiceChatIfAvailable** | Enable voice chat in lobbies                                           | `false` |
| **bAllowJoinViaPresence**           | Allow friends to join via presence                                     | `true`  |
| **LobbyCharacterConfig**            | Reference to character configuration data asset                        | `null`  |

### 2. Character Configuration

Create a **Data Asset** of type `EML_CharacterConfig`:

1. **Right-click** in Content Browser → **Miscellaneous → Data Asset**
2. Select **EML_CharacterConfig** as the class
3. Name it: `DA_LobbyCharacters`
4. Configure:
   - **Available Characters**: Array of character configurations
   - **Available Emotes**: Array of emote configurations
   - **Default Character**: Default character to spawn

### 3. Matchmaking Settings

In `EML_Subsystem`, configure:

| Setting                      | Description                                  | Default |
| ---------------------------- | -------------------------------------------- | ------- |
| **MaxRetries**               | Maximum number of matchmaking retry attempts | `4`     |
| **CurrentRetry**             | Current retry count (runtime)                | `0`     |
| **bIsMatchmakingCanceled**   | Whether matchmaking was canceled             | `false` |
| **bIsMatchmakingInProgress** | Whether matchmaking is currently active      | `false` |

---

## Features List

### 🎮 Core Lobby Features

#### 1. **Session Management**

- ✅ Create Multiplayer sessions (Lobbies or Sessions)
- ✅ Join existing sessions
- ✅ Find available sessions
- ✅ Destroy sessions
- ✅ Session advertising (public/private)
- ✅ Presence integration
- ✅ Voice chat support

#### 2. **Lobby Hosting**

- ✅ Host lobby functionality
- ✅ Automatic lobby creation on login
- ✅ Host authority management
- ✅ Lobby persistence

#### 3. **Matchmaking**

- ✅ Basic game matchmaking
- ✅ Automatic retry logic (configurable)
- ✅ Matchmaking cancellation
- ✅ Custom matchmaking settings
- ✅ Session creation on match found

#### 4. **Invite System**

- ✅ Send game invites to friends
- ✅ Accept invites
- ✅ Invite notifications
- ✅ Friend mapping cache for reliable invites

### 👥 Social Features

#### 5. **Friends System**

- ✅ Friends list retrieval
- ✅ Friend online status
- ✅ Friend presence information
- ✅ Friend display names
- ✅ Pre-cache friend mappings (EpicAccountId → ProductUserId)

#### 6. **Chat System**

- ✅ In-lobby text chat
- ✅ Message replication (server → all clients)
- ✅ Chat message events
- ✅ Sender identification

#### 7. **Presence**

- ✅ Player presence status
- ✅ Join via presence
- ✅ Presence-based session discovery

### 🏆 Progression Features

#### 8. **Achievements**

- ✅ Query player achievements
- ✅ Achievement progress tracking
- ✅ Achievement unlock status
- ✅ Achievement descriptions (locked/unlocked)
- ✅ Hidden achievements support
- ✅ Unlock timestamps

#### 9. **Player Stats**

- ✅ Get player statistics
- ✅ Set player statistics
- ✅ Multiple stat queries
- ✅ Stat value retrieval

#### 10. **Leaderboards**

- ✅ Query leaderboard ranks
- ✅ Query around specific rank
- ✅ Query around player rank
- ✅ Leaderboard entry data (rank, score, player name)
- ✅ Multiple leaderboard support

### 🛒 E-Commerce Features

#### 11. **Store & Offers**

- ✅ Query available offers
- ✅ Offer details (name, description, price)
- ✅ Offer images
- ✅ Purchase offers
- ✅ Transaction tracking

#### 12. **Inventory**

- ✅ Get owned items
- ✅ Inventory refresh
- ✅ Item ownership verification

### 🎭 Character System

#### 13. **Character Management**

- ✅ Multiple character selection
- ✅ Character spawning in lobby
- ✅ Character change system
- ✅ Character replication (server → clients)

#### 14. **Emotes**

- ✅ Emote system
- ✅ Emote animations
- ✅ Emote configuration

### 🔧 Utility Features

#### 15. **Player Information**

- ✅ Get player nickname
- ✅ Check login status
- ✅ Get session owner
- ✅ Unique Net ID comparison
- ✅ Player profile image requests

#### 16. **Session Utilities**

- ✅ Check if in online session
- ✅ Check if friend is in session
- ✅ Session name validation
- ✅ Session state queries

---

## Step-by-Step Setup Guide

### Phase 1: Initial Setup

#### Step 1.1: Install and Enable Plugin

1. Copy plugin to `Plugins/` folder
2. Open project in Unreal Editor
3. Go to **Edit → Plugins**
4. Enable **Extreme Multiplayer Lobby**
5. Restart editor

#### Step 1.2: Configure EOSKit

1. Open **Project Settings → Plugins → EOS Kit**
2. Add EOS Artifact with credentials:
   - Client ID
   - Client Secret
   - Product ID
   - Sandbox ID
   - Deployment ID
   - Encryption Key
3. Set **Default Artifact Name**
4. Configure overlay settings if needed
5. Save and restart

#### Step 1.3: Verify EOS Login

1. Implement EOS login in your game
2. Test login functionality
3. Ensure user is logged in before using EML

### Phase 2: Lobby Setup

#### Step 2.1: Create Lobby Level

1. Create a new level or use existing: `L_Lobby1`
2. Add **Player Start** actors for spawn points
3. Design your lobby environment
4. Save level

#### Step 2.2: Create Game Mode Blueprint

1. Create Blueprint class inheriting from your base Game Mode
2. Name it: `BP_Lobby_GM`
3. Set **Game State Class** to `EML_LobbyGameState`
4. Set **Player Controller Class** to `EML_LobbyController`
5. Set **HUD Class** to `EML_LobbyHUD` (optional)
6. Set **Default Pawn Class** to your lobby pawn

#### Step 2.3: Create Player Controller Blueprint

1. Create Blueprint class inheriting from `EML_LobbyController`
2. Name it: `BP_Lobby_PC`
3. Configure lobby settings:
   - `bShouldAdvertise = true`
   - `bUsesPresence = true`
   - `NumPublicConnections = 4`
   - `bAllowInvites = true`
4. Implement `HostLobby()` event (override BlueprintNativeEvent)
5. Implement `OnHostLobbySuccess()` event
6. Implement `OnHostLobbyFailed()` event

#### Step 2.4: Create Character Config Data Asset

1. Right-click in Content Browser → **Miscellaneous → Data Asset**
2. Select **EML_CharacterConfig**
3. Name it: `DA_LobbyCharacters`
4. Configure:
   - Add characters to **Available Characters** array
   - Add emotes to **Available Emotes** array
   - Set **Default Character**
5. Assign to `BP_Lobby_PC` → **Lobby Character Config**

### Phase 3: HUD and UI Setup

#### Step 3.1: Create Lobby HUD

1. Create Blueprint class inheriting from `EML_LobbyHUD`
2. Name it: `BP_LobbyHUD`
3. Design your lobby UI:
   - Player list widget
   - Chat widget
   - Ready button
   - Character selection
   - Settings menu

#### Step 3.2: Create UI Widgets

**Player List Widget:**

- Display connected players
- Show ready status
- Show player names
- Kick player (host only)

**Chat Widget:**

- Bind to `EML_LobbyGameState → OnChatMessageReceived`
- Display chat messages
- Input field for sending messages
- Call `EML_LobbyController → SendTextMessage()`

**Ready System Widget:**

- Ready/Unready button
- Call `EML_LobbyController → SetReady()`
- Check `EML_LobbyController → IsEveryoneReadyInLobby()`
- Show ready status for all players

**Character Selection Widget:**

- Display available characters from `LobbyCharacterConfig`
- Call `EML_LobbyController → ChangeCharacter()`
- Show selected character

### Phase 4: Integration

#### Step 4.1: Login Flow

```cpp
// In your login Blueprint/C++
1. Call EOS login (using EOSKit)
2. Wait for login success
3. Call: UEML_OnlineFunctions::EnsureEOSKitIdentityLoggedIn()
4. Call: UEML_OnlineFunctions::PreCacheFriendMappings() (optional but recommended)
5. Transition to lobby level
```

#### Step 4.2: Lobby Hosting Flow

```cpp
// In EML_LobbyController Blueprint
1. On login complete → ReadyToHostLobby() is called automatically
2. Override HostLobby() event:
   - Get EML_Subsystem from GameInstance
   - Call CreateSession() with settings
   - Wait for OnCreateSessionComplete delegate
3. On success → OnHostLobbySuccess() event fires
4. On failure → OnHostLobbyFailed() event fires
```

#### Step 4.3: Joining Sessions

```cpp
// Using EML_Subsystem
1. Call FindMultiplayerSessions() to search
2. Wait for OnFindSessionsComplete delegate
3. Select a session from results
4. Call JoinSession() (via OnlineSubsystem)
5. Wait for OnJoinSessionComplete delegate
6. Travel to session level
```

---

## Core Systems

### 1. EML_Subsystem (Session Management)

**Location**: `UEML_Subsystem` (GameInstance Subsystem)

**Key Functions:**

- `FindMultiplayerSessions()` - Search for available sessions
- `CreateSession()` - Create a new Multiplayer session
- `DestroyMultiplayerSession()` - Destroy a session
- `StartBasicGameMatchmaking()` - Start matchmaking
- `CancelMatchmaking()` - Cancel active matchmaking

**Delegates:**

- `OnFindSessionsComplete` - Fired when session search completes
- `OnCreateSessionComplete` - Fired when session creation completes
- `OnJoinSessionComplete` - Fired when join completes
- `OnDestroySessionComplete` - Fired when session is destroyed
- `OnStartMatchmakingComplete` - Fired when matchmaking finds a match
- `OnMatchmakingCanceled` - Fired when matchmaking is canceled

**Example Usage:**

```cpp
// Get subsystem
UEML_Subsystem* EMLSubsystem = GetGameInstance()->GetSubsystem<UEML_Subsystem>();

// Bind delegates
EMLSubsystem->OnCreateSessionComplete.AddDynamic(this, &AMyClass::OnSessionCreated);
EMLSubsystem->OnFindSessionsComplete.AddDynamic(this, &AMyClass::OnSessionsFound);

// Create session
EMLSubsystem->CreateSession(
    true,  // bUseLobbies
    4,     // NumberOfPublicConnections
    0,     // NumberOfPrivateConnections
    true,  // bUsePresence
    true,  // bAllowInvites
    false  // bUseVoiceChat
);

// Find sessions
EMLSubsystem->FindMultiplayerSessions(true, true); // bUseLobbies, bUsePresence
```

### 2. EML_LobbyController (Lobby Management)

**Location**: `AEML_LobbyController` (Player Controller)

**Key Functions:**

- `HostLobby()` - BlueprintNativeEvent: Override to implement hosting logic
- `ReadyToHostLobby()` - Called automatically when ready to host
- `SendTextMessage()` - Send chat message to lobby
- `SetReady()` - Set player ready state
- `IsReady()` - Check if player is ready
- `IsEveryoneReadyInLobby()` - Check if all players are ready
- `ChangeCharacter()` - Change player's lobby character
- `KickPlayerFromLobby()` - Kick a player (host only)
- `ApplyPlayerDisplayName()` - Set player display name

**Events:**

- `OnHostLobbySuccess()` - BlueprintNativeEvent: Called when hosting succeeds
- `OnHostLobbyFailed()` - BlueprintNativeEvent: Called when hosting fails

**Example Usage:**

```cpp
// In Blueprint, override HostLobby():
1. Get EML_Subsystem
2. Call CreateSession() with desired settings
3. Bind to OnCreateSessionComplete
4. On success → Call OnHostLobbySuccess()
5. On failure → Call OnHostLobbyFailed()

// Send chat message
LobbyController->SendTextMessage(TEXT("Hello, lobby!"));

// Set ready
LobbyController->SetReady(true);

// Check if everyone ready
if (LobbyController->IsEveryoneReadyInLobby())
{
    // Start game or travel to match level
}
```

### 3. EML_LobbyGameState (Lobby State)

**Location**: `AEML_LobbyGameState` (Game State)

**Key Features:**

- Chat message distribution
- Replicated chat system

**Delegates:**

- `OnChatMessageReceived` - Fired when a chat message is received

**Example Usage:**

```cpp
// In Blueprint Widget
AEML_LobbyGameState* GameState = GetWorld()->GetGameState<AEML_LobbyGameState>();
if (GameState)
{
    GameState->OnChatMessageReceived.AddDynamic(this, &UMyChatWidget::OnChatMessage);
}

// Handle message
void UMyChatWidget::OnChatMessage(FEML_ChatMessage Message)
{
    // Display message: Message.Sender, Message.Message
}
```

### 4. EML_OnlineFunctions (Online Services)

**Location**: `UEML_OnlineFunctions` (Blueprint Function Library)

**Key Functions:**

#### Authentication & Identity

- `IsLoggedIn()` - Check if player is logged in
- `GetPlayerNickname()` - Get player's display name
- `EnsureEOSKitIdentityLoggedIn()` - Ensure EOS identity is logged in
- `PreCacheFriendMappings()` - Pre-cache friend ID mappings

#### Friends

- `RefreshFriendsList()` - Get friends list
- `InviteUserToGame()` - Send invite to friend

#### Stats

- `GetPlayerStats()` - Query player statistics
- `SetPlayerStats()` - Update player statistics

#### Achievements

- `GetAchievements()` - Get player achievements

#### Leaderboards

- `GetLeaderboard()` - Query leaderboard data

#### Store & Inventory

- `QueryOffers()` - Get available store offers
- `PurchaseOffer()` - Purchase an offer
- `GetOwnedItems()` - Get player's inventory

#### Session Utilities

- `IsInOnlineGameSession()` - Check if in session
- `IsFriendInOnlineGameSession()` - Check if friend is in session
- `GetSessionOwner()` - Get session owner's ID
- `IsUniqueNetIdEqual()` - Compare two Unique Net IDs

#### Utilities

- `RequestPlayerProfileImage()` - Request player avatar image
- `IsRunningSteamSubsystem()` - Check if using Steam
- `GetBaseGameState()` - Get EML_LobbyGameState

**Example Usage:**

```cpp
// Check login status
if (UEML_OnlineFunctions::IsLoggedIn(WorldContext))
{
    // Player is logged in
}

// Get friends list
UEML_OnlineFunctions::RefreshFriendsList(
    WorldContext,
    FEML_OnFriendsListRefreshed::CreateLambda([](const TArray<FEML_Friend>& Friends)
    {
        for (const FEML_Friend& Friend : Friends)
        {
            UE_LOG(LogTemp, Log, TEXT("Friend: %s, Online: %d"),
                *Friend.DisplayName, Friend.bIsOnline);
        }
    })
);

// Get achievements
UEML_OnlineFunctions::GetAchievements(
    WorldContext,
    FEML_OnAchievementsRefreshed::CreateLambda([](const TArray<FEML_Achievement>& Achievements)
    {
        for (const FEML_Achievement& Achievement : Achievements)
        {
            UE_LOG(LogTemp, Log, TEXT("Achievement: %s, Progress: %.2f"),
                *Achievement.Id, Achievement.Progress);
        }
    })
);

// Get leaderboard
UEML_OnlineFunctions::GetLeaderboard(
    WorldContext,
    TEXT("Players"),  // Leaderboard name
    10,              // Rank (center)
    10,              // Range (entries around rank)
    FEML_OnLeaderboardRefreshed::CreateLambda([](const TArray<FEML_LeaderboardEntry>& Entries)
    {
        for (const FEML_LeaderboardEntry& Entry : Entries)
        {
            UE_LOG(LogTemp, Log, TEXT("Rank %d: %s - Score: %d"),
                Entry.Rank, *Entry.PlayerName, Entry.Score);
        }
    })
);
```

---

## Blueprint Integration

### Common Blueprint Patterns

#### 1. Login → Lobby Flow

```
Event BeginPlay
  → Check IsLoggedIn
    → If Not Logged In
      → Call EOS Login (EOSKit)
      → On Login Success
        → Call EnsureEOSKitIdentityLoggedIn
        → Call PreCacheFriendMappings (optional)
        → Open Lobby Level
    → If Logged In
      → Open Lobby Level
```

#### 2. Host Lobby Flow

```
Event OnLoggedIn (from EML_LobbyController)
  → ReadyToHostLobby (automatic)
    → Override HostLobby Event
      → Get EML_Subsystem
      → Call CreateSession
        → bUseLobbies = true
        → NumPublicConnections = 4
        → bUsePresence = true
        → bAllowInvites = true
      → Bind OnCreateSessionComplete
        → On Success
          → Call OnHostLobbySuccess
          → Show "Lobby Created" UI
        → On Failure
          → Call OnHostLobbyFailed
          → Show Error Message
```

#### 3. Join Session Flow

```
Button: Find Sessions
  → Get EML_Subsystem
  → Call FindMultiplayerSessions
    → bUseLobbies = true
    → bUsePresence = true
  → Bind OnFindSessionsComplete
    → Display Sessions in UI
    → On Session Selected
      → Get OnlineSubsystem
      → Call JoinSession
      → Bind OnJoinSessionComplete
        → On Success
          → Travel to Session Level
        → On Failure
          → Show Error Message
```

#### 4. Chat System

```
Widget: Chat Widget
  → Bind to GameState → OnChatMessageReceived
    → On Message Received
      → Add Message to Chat Log
      → Scroll to Bottom

  → Input Field: On Text Committed
    → Get LobbyController
    → Call SendTextMessage
    → Clear Input Field
```

#### 5. Ready System

```
Widget: Ready Button
  → On Clicked
    → Get LobbyController
    → Call SetReady (toggle)
    → Update Button Text/Icon

  → Timer: Check Ready Status
    → Call IsEveryoneReadyInLobby
      → If True
        → Enable "Start Game" Button
      → If False
        → Disable "Start Game" Button
```

#### 6. Friends List

```
Widget: Friends List
  → Event Construct
    → Call RefreshFriendsList
    → Bind OnFriendsListRefreshed
      → Clear List
      → For Each Friend
        → Create Friend Entry Widget
        → Set Display Name
        → Set Online Status
        → Set Invite Button
          → On Clicked
            → Call InviteUserToGame
```

#### 7. Achievements Display

```
Widget: Achievements
  → Event Construct
    → Call GetAchievements
    → Bind OnAchievementsRefreshed
      → Clear List
      → For Each Achievement
        → Create Achievement Entry Widget
        → Set Title
        → Set Progress Bar (Progress / 100.0)
        → Set Description (based on unlock status)
        → Set Locked/Unlocked Icon
```

#### 8. Leaderboard Display

```
Widget: Leaderboard
  → Event Construct
    → Call GetLeaderboard
      → Leaderboard Name = "Players"
      → Rank = 10
      → Range = 10
    → Bind OnLeaderboardRefreshed
      → Clear List
      → For Each Entry
        → Create Leaderboard Entry Widget
        → Set Rank
        → Set Player Name
        → Set Score
```

---

## C++ Integration

### Including Headers

```cpp
#include "EML_OnlineFunctions.h"
#include "EML_Subsystem.h"
#include "EML_LobbyController.h"
#include "EML_LobbyGameState.h"
#include "EML_CharacterConfig.h"
```

### Example: Custom Lobby Controller

```cpp
UCLASS()
class MYGAME_API AMyLobbyController : public AEML_LobbyController
{
    GENERATED_BODY()

public:
    virtual void HostLobby_Implementation() override
    {
        // Get EML Subsystem
        if (UEML_Subsystem* EMLSubsystem = GetGameInstance()->GetSubsystem<UEML_Subsystem>())
        {
            // Bind to delegate
            EMLSubsystem->OnCreateSessionComplete.AddDynamic(this, &AMyLobbyController::OnSessionCreated);

            // Create session
            EMLSubsystem->CreateSession(
                true,  // bUseLobbies
                4,     // NumPublicConnections
                0,     // NumPrivateConnections
                true,  // bUsePresence
                true,  // bAllowInvites
                false  // bUseVoiceChat
            );
        }
    }

    UFUNCTION()
    void OnSessionCreated(bool bWasSuccessful, const FString& SessionName)
    {
        if (bWasSuccessful)
        {
            OnHostLobbySuccess();
        }
        else
        {
            OnHostLobbyFailed();
        }
    }
};
```

### Example: Custom Game Mode

```cpp
UCLASS()
class MYGAME_API AMyLobbyGameMode : public AGameModeBase
{
    GENERATED_BODY()

public:
    AMyLobbyGameMode()
    {
        GameStateClass = AEML_LobbyGameState::StaticClass();
        PlayerControllerClass = AEML_LobbyController::StaticClass();
        HUDClass = AEML_LobbyHUD::StaticClass();
    }
};
```

---

## Data Structures

### FEML_Friend

```cpp
struct FEML_Friend
{
    FString DisplayName;        // Friend's display name
    FString RealName;            // Friend's real name
    FString Presence;            // Friend's presence status
    FUniqueNetIdRepl UniqueNetId; // Friend's unique ID
    bool bIsOnline;              // Is friend online?
};
```

### FEML_PlayerStat

```cpp
struct FEML_PlayerStat
{
    FString StatName;   // Stat identifier
    FString StatValue;  // Stat value (as string)
};
```

### FEML_LeaderboardEntry

```cpp
struct FEML_LeaderboardEntry
{
    FString PlayerName; // Player's display name
    int32 Rank;         // Player's rank
    int32 Score;        // Player's score
};
```

### FEML_Achievement

```cpp
struct FEML_Achievement
{
    FString Id;              // Achievement ID
    double Progress;        // Progress (0.0 to 100.0)
    FText Title;             // Achievement title
    FText LockedDesc;        // Description when locked
    FText UnlockedDesc;      // Description when unlocked
    bool bIsHidden;          // Is achievement hidden?
    FDateTime UnlockTime;    // When was it unlocked?
};
```

### FEML_OffersStruct

```cpp
struct FEML_OffersStruct
{
    FString ItemID;              // Offer/item ID
    FText ItemName;              // Item name
    FText Description;            // Short description
    FText LongDescription;       // Long description
    FText RegularPriceText;      // Regular price (formatted)
    int64 RegularPrice;          // Regular price (numeric)
    FText PriceText;             // Current price (formatted)
    int64 NumericPrice;          // Current price (numeric)
    FDateTime ReleaseDate;       // When item releases
    FDateTime ExpirationDate;    // When offer expires
    UTexture2D* Image;            // Item image
    FString ImageUrl;            // Image URL (if needed)
};
```

### FEML_ChatMessage

```cpp
struct FEML_ChatMessage
{
    FString Sender;   // Message sender
    FString Message;  // Message content
};
```

---

## Troubleshooting

### Common Issues

#### Issue 1: "Not Logged In" Errors

**Symptoms**: Functions return empty data or fail
**Solution**:

1. Ensure EOS login is completed before using EML functions
2. Call `EnsureEOSKitIdentityLoggedIn()` after EOS login
3. Check `IsLoggedIn()` before calling EML functions

#### Issue 2: Friends List Empty

**Symptoms**: `RefreshFriendsList()` returns empty array
**Solution**:

1. Verify EOS friends are added in Epic Games Launcher
2. Ensure user is logged in with Epic account (not just EOS)
3. Check EOS permissions for friends access

#### Issue 3: Invites Not Working

**Symptoms**: Invites not received or fail to join
**Solution**:

1. Call `PreCacheFriendMappings()` after login
2. Ensure both players are logged in
3. Verify EOS overlay is enabled (if using overlay invites)
4. Check network connectivity

#### Issue 4: Session Creation Fails

**Symptoms**: `OnCreateSessionComplete` fires with `bWasSuccessful = false`
**Solution**:

1. Check EOS credentials are valid
2. Verify EOS platform is initialized
3. Check `NumPublicConnections` is valid (not 0)
4. Ensure user is logged in
5. Check EOS service status

#### Issue 5: Leaderboard Returns Empty

**Symptoms**: `GetLeaderboard()` returns no entries
**Solution**:

1. Verify leaderboard exists in Epic Developer Portal
2. Check leaderboard name matches exactly
3. Ensure leaderboard is enabled for your deployment
4. Verify players have scores (may be empty if no one has played)

#### Issue 6: Achievements Not Loading

**Symptoms**: `GetAchievements()` returns empty array
**Solution**:

1. Verify achievements are defined in Epic Developer Portal
2. Check achievements are enabled for your deployment
3. Ensure user is logged in
4. Wait a few seconds after login before querying (EOS needs time to initialize)

#### Issue 7: Matchmaking Never Finds Match

**Symptoms**: Matchmaking runs indefinitely
**Solution**:

1. Check `MaxRetries` setting (default: 4)
2. Verify there are other players searching
3. Check matchmaking settings (connection counts, etc.)
4. Call `CancelMatchmaking()` to stop

#### Issue 8: Chat Messages Not Appearing

**Symptoms**: Messages sent but not received
**Solution**:

1. Ensure `EML_LobbyGameState` is set in Game Mode
2. Bind to `OnChatMessageReceived` delegate
3. Check network replication is working
4. Verify you're in a valid session

---

## Best Practices

### 1. Login Flow

- ✅ Always check `IsLoggedIn()` before using EML functions
- ✅ Call `EnsureEOSKitIdentityLoggedIn()` after EOS login
- ✅ Call `PreCacheFriendMappings()` for reliable invites
- ✅ Wait 2-3 seconds after login before querying achievements/stats

### 2. Session Management

- ✅ Always destroy old sessions before creating new ones
- ✅ Handle session creation failures gracefully
- ✅ Use presence for better friend discovery
- ✅ Set appropriate connection limits

### 3. Error Handling

- ✅ Always check delegate success parameters
- ✅ Show user-friendly error messages
- ✅ Log errors for debugging
- ✅ Implement retry logic for critical operations

### 4. Performance

- ✅ Cache friends list (don't refresh every frame)
- ✅ Limit leaderboard queries (don't spam)
- ✅ Use appropriate rank ranges for leaderboards
- ✅ Cache achievement data

### 5. UI/UX

- ✅ Show loading indicators for async operations
- ✅ Disable buttons during operations
- ✅ Provide feedback for all user actions
- ✅ Handle network disconnections gracefully

### 6. Security

- ✅ Validate all user inputs
- ✅ Don't trust client data (use server RPCs)
- ✅ Sanitize chat messages
- ✅ Verify session ownership before kicking players

---

## Advanced Features

### Custom Matchmaking

```cpp
// In EML_Subsystem
StartBasicGameMatchmaking(
    ExtraSettings,           // Custom matchmaking criteria
    true,                    // bUseLobbies
    true,                    // bUsePresence
    4,                       // NumPublicConnections
    0,                       // NumPrivateConnections
    false,                   // bUseVoiceChat
    true,                    // bAllowInvites
    true                     // bShouldAdvertise
);
```

### Character System Integration

```cpp
// Change character
FEML_AvailableCharacterConfig CharacterConfig;
CharacterConfig.CharacterName = TEXT("Warrior");
CharacterConfig.CharacterClass = WarriorClass;
LobbyController->ChangeCharacter(CharacterConfig);
```

### Profile Image Loading

```cpp
UTexture2D* ProfileImage = nullptr;
bool bRequestInProgress = false;

UEML_OnlineFunctions::RequestPlayerProfileImage(
    WorldContext,
    Friend.UniqueNetId,
    DefaultAvatarTexture,
    ProfileImage,
    bRequestInProgress
);

// ProfileImage will be set when loaded (async)
```

---

## File Structure Reference

```
Plugins/Extreme Multiplayer lobby/
├── Source/
│   └── ExtremeMultiplayerLobby/
│       ├── Public/
│       │   ├── EML_OnlineFunctions.h      # Online services functions
│       │   ├── EML_Subsystem.h            # Session management subsystem
│       │   ├── EML_LobbyController.h      # Lobby player controller
│       │   ├── EML_LobbyGameState.h       # Lobby game state
│       │   ├── EML_LobbyHUD.h            # Lobby HUD
│       │   ├── EML_LobbyPlayerState.h     # Lobby player state
│       │   └── EML_CharacterConfig.h     # Character configuration
│       └── Private/
│           └── [Implementation files]
├── Content/
│   ├── Blueprints/                        # Example blueprints
│   ├── Widgets/                           # UI widgets
│   └── EML/                               # Lobby content
└── README.md
```

---

## Quick Reference Card

### Essential Functions

| Function                      | Purpose            | Returns                         |
| ----------------------------- | ------------------ | ------------------------------- |
| `IsLoggedIn()`                | Check login status | `bool`                          |
| `RefreshFriendsList()`        | Get friends        | `TArray<FEML_Friend>`           |
| `GetAchievements()`           | Get achievements   | `TArray<FEML_Achievement>`      |
| `GetLeaderboard()`            | Get leaderboard    | `TArray<FEML_LeaderboardEntry>` |
| `GetPlayerStats()`            | Get stats          | `TArray<FEML_PlayerStat>`       |
| `SetPlayerStats()`            | Update stats       | `void`                          |
| `CreateSession()`             | Create lobby       | `bool`                          |
| `FindMultiplayerSessions()`   | Find sessions      | `bool`                          |
| `StartBasicGameMatchmaking()` | Start matchmaking  | `bool`                          |

### Essential Delegates

| Delegate                     | Fires When               |
| ---------------------------- | ------------------------ |
| `OnFindSessionsComplete`     | Session search completes |
| `OnCreateSessionComplete`    | Session created          |
| `OnJoinSessionComplete`      | Joined session           |
| `OnStartMatchmakingComplete` | Matchmaking found match  |
| `OnChatMessageReceived`      | Chat message received    |
| `OnFriendsListRefreshed`     | Friends list updated     |
| `OnAchievementsRefreshed`    | Achievements loaded      |
| `OnLeaderboardRefreshed`     | Leaderboard loaded       |

---

## Support & Resources

- **Plugin Location**: `Plugins/Extreme Multiplayer lobby/`
- **Documentation**: This guide
- **Data Table Guide**: See `DATA_TABLE_GUIDE.md` in plugin folder
- **EOSKit Documentation**: Required for EOS setup

---

<!--  -->

## Version History

- **v1.0** (Current)
  - Initial release
  - Full EOS integration
  - Lobby system
  - Social features
  - Progression features
  - E-commerce features

---

## License

See `LICENSE` file in plugin directory.

---

**End of Documentation**

_Last Updated: 2025_
_Plugin Version: 1.0_
_Engine Version: 5.7.0_
