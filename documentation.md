# Extreme Multiplayer Lobby � Blueprint Function Reference

## Getting Started (Blueprint Basics)

- Create a Blueprint subclass (e.g., AEML_LobbyController or HUD) via Add New ? Blueprint Class and choose the appropriate parent.
- Open the Blueprint, use the Event Graph for logic, and the Designer (for Widgets) to bind UI controls.
- Use Add Event to override BlueprintNativeEvent functions or to bind delegates.
- Drag off references (Controller, HUD, WorldContext) to find the functions listed below.
- For async functions with delegates, add a Custom Event and wire it into the delegate pin.

## AEML_LobbyController

Functions are listed alphabetically.

- ApplyPlayerDisplayName(InDisplayName)

  - Purpose: Apply a display name to this controller�s PlayerState.
  - Params: InDisplayName (FString).
  - Return: None.
  - Networking: Call on owning client or server; server RPC applies authoritative state.
  - Usage: Set immediately after login/profile selection.
  - Implementation (steps):
    1. In your login completion flow, get the player controller (Self in controller BP).
    2. Call ApplyPlayerDisplayName, passing platform name or prompted name.
    3. Update UI labels bound to PlayerState display name.

- ChangeCharacter(CharacterConfig)

  - Purpose: Switch the player�s lobby character using the provided configuration.
  - Params: CharacterConfig (FEML_AvailableCharacterConfig).
  - Return: None.
  - Networking: Client-callable; uses ServerChangeCharacter; ClientChangeCharacter relays updates.
  - Usage: Bind to character-selection UI.
  - Implementation (steps):
    1. On character tile/button click, call ChangeCharacter on the owning controller.
    2. Optionally disable the UI until the selection returns via replication.
    3. Update the local preview mesh; remote clients see updates via replication.

- HostLobby() (BlueprintNativeEvent)

  - Purpose: Start hosting a lobby (override in BP for flow/UI).
  - Params: None.
  - Return: None.
  - Networking: Host/server context.
  - Usage: Trigger from �Host� button.
  - Implementation (steps):
    1. In your controller BP, override HostLobby (Add Event ? Event HostLobby).
    2. Show a �hosting�� widget and call your session create logic.
    3. On success/failure, route to OnHostLobbySuccess or OnHostLobbyFailed.

- IsEveryoneReadyInLobby()

  - Purpose: Check if all players are ready.
  - Params: None.
  - Return: bool.
  - Networking: Read-only.
  - Usage: Gate match start button.
  - Implementation (steps):
    1. On a timer or UI tick, call IsEveryoneReadyInLobby.
    2. If true, enable Start; if false, disable Start.

- IsReady()

  - Purpose: Get this player�s ready state.
  - Params: None.
  - Return: bool.
  - Networking: Read-only.
  - Usage: Update ready toggle visuals.
  - Implementation (steps):
    1. Bind your Ready checkbox state to IsReady.
    2. Change text/icon color based on the returned value.

- KickPlayerFromLobby(ControllerRef)

  - Purpose: Remove a player from the lobby.
  - Params: ControllerRef (AEML_LobbyController\* target).
  - Return: None.
  - Networking: Host/server should invoke; ClientKickPlayer notifies target.
  - Usage: Admin/host moderation action.
  - Implementation (steps):
    1. From a host-only UI list, select a player and call KickPlayerFromLobby.
    2. Show a confirm dialog before calling.
    3. On the kicked client, handle ClientKickPlayer to show a message and travel to menu.

- OnHostLobbyFailed() (BlueprintNativeEvent)

  - Purpose: Handle host failure.
  - Params: None.
  - Return: None.
  - Networking: Host/server.
  - Implementation (steps):
    1. Override OnHostLobbyFailed in BP.
    2. Hide �hosting�� UI; show an error and Retry/Back buttons.

- OnHostLobbySuccess() (BlueprintNativeEvent)

  - Purpose: Handle successful host.
  - Params: None.
  - Return: None.
  - Networking: Host/server.
  - Implementation (steps):
    1. Override OnHostLobbySuccess in BP.
    2. Hide loading UI; create lobby widgets; enable invite/start buttons.

- SendTextMessage(Message)

  - Purpose: Broadcast a chat message to the lobby.
  - Params: Message (FString).
  - Return: None.
  - Networking: Callable on client or server; ServerSendTextMessage relays to all.
  - Usage: Chat submit action.
  - Implementation (steps):
    1. On chat input submit, call SendTextMessage with the text.
    2. Optionally append locally as pending; when chat list replicates, refresh to avoid duplicates.

- SetReady(bReady)
  - Purpose: Set this player�s ready state and replicate it.
  - Params: bReady (bool).
  - Return: None.
  - Networking: Callable on client or server; ServerSetReady authoritative.
  - Usage: Ready/unready button handler.
  - Implementation (steps):
    1. On Ready button press, toggle a bool and call SetReady.
    2. Disable customization UI while ready (optional).
    3. Listen for state replication to update all clients.

## UEML_OnlineFunctions

Functions are listed alphabetically.

- EnsureEOSKitIdentityLoggedIn(WorldContextObject)

  - Purpose: Ensure EOSKit identity (PersistentAuth) is logged in after custom auth success.
  - Params: WorldContextObject.
  - Return: None.
  - Networking: Local client.
  - Implementation (steps):
    1. After your login node succeeds, call this once.
    2. On completion, proceed to friends/session operations.

- GetAchievements(WorldContextObject, OnAchievementsRefreshed)

  - Purpose: Query player achievements.
  - Params: WorldContextObject, OnAchievementsRefreshed (delegate).
  - Return: None (async).
  - Networking: Local client async.
  - Implementation (steps):
    1. Create a Custom Event (e.g., OnAchievementsReady).
    2. Call GetAchievements, wiring the delegate to that event.
    3. In the event, rebuild the achievements list; handle empty/failure states.

- GetBaseGameState(WorldContextObject)

  - Purpose: Fetch AEML_LobbyGameState safely.
  - Params: WorldContextObject.
  - Return: AEML_LobbyGameState\* or nullptr.
  - Networking: Read-only helper.
  - Implementation (steps):
    1. Call GetBaseGameState before reading lobby data.
    2. Branch on null to avoid using it before the world is ready.

- GetLeaderboard(WorldContextObject, LeaderboardName, Rank, Range, OnLeaderboardRefreshed)

  - Purpose: Query leaderboard entries.
  - Params: WorldContextObject, LeaderboardName (FName), Rank, Range, OnLeaderboardRefreshed (delegate).
  - Return: None (async).
  - Networking: Local client async.
  - Implementation (steps):
    1. Create a Custom Event (e.g., OnLeaderboardReady).
    2. Call GetLeaderboard, bind delegate to the event.
    3. In the event, populate a list view with rank/name/score; paginate if needed.

- GetOwnedItems(WorldContextObject, OnOwnedItemsRefreshed)

  - Purpose: Query owned inventory items.
  - Params: WorldContextObject, OnOwnedItemsRefreshed (delegate).
  - Return: None (async).
  - Networking: Local client async.
  - Implementation (steps):
    1. Create a Custom Event (e.g., OnOwnedItemsReady).
    2. Call GetOwnedItems, bind delegate to the event.
    3. In the event, update entitlement flags and refresh inventory UI.

- GetPlayerNickname(WorldContextObject)

  - Purpose: Retrieve the local player�s nickname.
  - Params: WorldContextObject.
  - Return: FString.
  - Networking: Local query.
  - Implementation (steps):
    1. On widget construct, call GetPlayerNickname.
    2. Set your display name text block from the returned string.

- GetPlayerStats(WorldContextObject, StatName, OnPlayerStatsRefreshed)

  - Purpose: Fetch player stat values.
  - Params: WorldContextObject, StatName (TArray<FString>), OnPlayerStatsRefreshed (delegate).
  - Return: None (async).
  - Networking: Local client async.
  - Implementation (steps):
    1. Create a Custom Event (e.g., OnStatsReady).
    2. Call GetPlayerStats with desired stat keys; bind delegate to the event.
    3. In the event, map values to UI labels/bars; handle missing values with defaults.

- GetSessionOwner(WorldContextObject, SessionName, bIsValid)

  - Purpose: Get the session owner�s net ID.
  - Params: WorldContextObject, SessionName, bIsValid (out bool).
  - Return: FUniqueNetIdRepl.
  - Networking: Local query.
  - Implementation (steps):
    1. Call GetSessionOwner; branch on bIsValid.
    2. Compare the returned ID with the local user to decide host-only UI.

- InviteUserToGame(WorldContextObject, Friend)

  - Purpose: Send an invite to a friend.
  - Params: WorldContextObject, Friend (FEML_Friend).
  - Return: None.
  - Networking: Local client.
  - Implementation (steps):
    1. Add an Invite button per friend row.
    2. On click, call InviteUserToGame with that row�s Friend data.
    3. On failure, show a toast and allow retry.

- IsFriendInOnlineGameSession(WorldContextObject, UniqueNetId)

  - Purpose: Check if a friend is in an online game session.
  - Params: WorldContextObject, UniqueNetId.
  - Return: bool.
  - Networking: Local query.
  - Implementation (steps):
    1. Call when rendering friend rows.
    2. If true, show a Join/Watch button; otherwise show Invite.

- IsInOnlineGameSession(WorldContextObject, SessionName = "PartySession")

  - Purpose: Check if local player is in the specified session.
  - Params: WorldContextObject, SessionName.
  - Return: bool.
  - Networking: Local query.
  - Implementation (steps):
    1. Call on lobby entry; if false, prompt to host or join.
    2. Gate Start/Invite buttons behind a true result.

- IsLoggedIn(WorldContextObject)

  - Purpose: Determine if the local user is logged in.
  - Params: WorldContextObject.
  - Return: bool.
  - Networking: Local query.
  - Implementation (steps):
    1. On menu load, call IsLoggedIn.
    2. If false, show login UI; if true, continue to lobby flow.

- IsRunningSteamSubsystem(WorldContextObject)

  - Purpose: Detect whether Steam subsystem is active.
  - Params: WorldContextObject.
  - Return: bool.
  - Networking: Local query.
  - Implementation (steps):
    1. Call once at startup; branch your platform-specific flows (Steam vs EOS).

- IsUniqueNetIdEqual(UniqueNetId1, UniqueNetId2)

  - Purpose: Compare two net IDs.
  - Params: UniqueNetId1, UniqueNetId2.
  - Return: bool.
  - Networking: Local utility.
  - Implementation (steps):
    1. Use to mark local player rows or check ownership/host.

- PreCacheFriendMappings(WorldContextObject, OnFriendMappingsCached)

  - Purpose: Cache EpicAccountId ? ProductUserId mappings for friends (faster invites).
  - Params: WorldContextObject, OnFriendMappingsCached (delegate).
  - Return: None (async).
  - Networking: Local client async.
  - Implementation (steps):
    1. Create a Custom Event (e.g., OnFriendMappingsReady).
    2. Call PreCacheFriendMappings, bind to that event.
    3. In the event, enable invite buttons on success; show a warning on failure.

- PurchaseOffer(WorldContextObject, OfferId, OnPurchaseComplete)

  - Purpose: Buy a store offer.
  - Params: WorldContextObject, OfferId, OnPurchaseComplete (delegate).
  - Return: None (async).
  - Networking: Local client async.
  - Implementation (steps):
    1. Wire store Buy button to call PurchaseOffer with the offer ID.
    2. Bind a Custom Event to OnPurchaseComplete to handle success/failure.
    3. On success, call GetOwnedItems to refresh entitlements; re-enable Buy button.

- QueryOffers(WorldContextObject, OnOffersRefreshed)

  - Purpose: Fetch available store offers.
  - Params: WorldContextObject, OnOffersRefreshed (delegate).
  - Return: None (async).
  - Networking: Local client async.
  - Implementation (steps):
    1. Create a Custom Event (e.g., OnOffersReady).
    2. On store open, call QueryOffers, binding the delegate to that event.
    3. In the event, populate offer tiles and hide the loading spinner.

- RefreshFriendsList(WorldContextObject, OnFriendsListRefreshed)

  - Purpose: Refresh the friends list.
  - Params: WorldContextObject, OnFriendsListRefreshed (delegate).
  - Return: None (async).
  - Networking: Local client async.
  - Implementation (steps):
    1. Create a Custom Event (e.g., OnFriendsReady).
    2. Call RefreshFriendsList, binding the delegate to that event.
    3. In the event, rebuild the friends list UI; throttle manual refresh clicks.

- RequestPlayerProfileImage(WorldContextObject, UniqueNetId, DefaultTexture, OutTexture, RequestInProgress)

  - Purpose: Retrieve a player�s profile image; fall back to default.
  - Params: WorldContextObject, UniqueNetId, DefaultTexture, OutTexture (out), RequestInProgress (out bool).
  - Return: None (async via out params).
  - Networking: Local client async.
  - Implementation (steps):
    1. When constructing a player card, call this node.
    2. If RequestInProgress is true, show DefaultTexture; when OutTexture updates, swap it in.

- SetPlayerStats(WorldContextObject, StatName, StatValue)
  - Purpose: Submit/update a player stat.
  - Params: WorldContextObject, StatName, StatValue.
  - Return: None.
  - Networking: Local client ? backend.
  - Implementation (steps):
    1. After a match ends, call SetPlayerStats with the stat key and value.
    2. Optionally follow with GetPlayerStats to refresh the UI with updated values.

## AEML_LobbyHUD

Functions are listed alphabetically.

- OnLoggedIn() (BlueprintNativeEvent, Callable)

  - Purpose: Handle successful login.
  - Params: None.
  - Return: bool.
  - Networking: Local client UI.
  - Implementation (steps):
    1. Override OnLoggedIn in your HUD BP (Add Event ? Event OnLoggedIn).
    2. Hide login widgets; create/show lobby menu widget.
    3. Optionally set presence to In Lobby.

- OnLoggedOut() (BlueprintNativeEvent)

  - Purpose: Handle logout cleanup/transition.
  - Params: None.
  - Return: bool.
  - Networking: Local client UI.
  - Implementation (steps):
    1. Override OnLoggedOut.
    2. Tear down lobby UI, clear timers, show login UI.

- OnLoginFailed() (BlueprintNativeEvent)

  - Purpose: Handle login failure UI/flow.
  - Params: None.
  - Return: bool.
  - Networking: Local client UI.
  - Implementation (steps):
    1. Override OnLoginFailed.
    2. Show an error message, Retry button, and optional support link.

- OnLoginProcessStarted() (BlueprintNativeEvent)

  - Purpose: Handle login start (e.g., spinner).
  - Params: None.
  - Return: bool.
  - Networking: Local client UI.
  - Implementation (steps):
    1. Override OnLoginProcessStarted.
    2. Spawn/show LoginInProgressWidget; disable other inputs until done.

- OnManualLoginRequired() (BlueprintNativeEvent)
  - Purpose: Prompt for manual login when auto-login is off or fails.
  - Params: None.
  - Return: bool.
  - Networking: Local client UI.
  - Implementation (steps):
    1. Override OnManualLoginRequired.
    2. Show manual login UI; pause auto-advance flows.

### Delegate

- OnFriendPresenceUpdated (BlueprintAssignable multicast)
  - Purpose: Notify when a friend�s presence changes.
  - Signature: (UserId, PresenceState (int32), StatusStr (FString), bIsOnline (bool)).
  - Networking: Local client; driven by presence updates.
  - Implementation (steps):
    1. In HUD or lobby widget, bind a Custom Event to OnFriendPresenceUpdated.
    2. Update friend row icons/colors based on PresenceState and bIsOnline.
