import json

from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.forms.models import model_to_dict
from ..models.user import User
from ..lib.token import generate_token, token_required
from ..models.friend_request import FriendRequest
from django.views.decorators.http import require_http_methods

@token_required
@csrf_exempt
def friend_request(request, user_id):
    """Handle POST (create friend request) requests and GET(friend requests)"""
    if request.method=="POST":     
        try:
            print("hellooooo 17 17")
            body =json.loads(request.body.decode("utf-8"))
            receiver_id = body.get("receiver_id")

            if not receiver_id:
                return JsonResponse({"error": "receiver_id is required"}, status =400)
                
            receiver =User.objects.get(id= receiver_id)
            requestor = User.objects.get(id=request.user_id)

            if FriendRequest.objects.filter(requestor = requestor, receiver =receiver).exists():
                return JsonResponse({"error" : "Friend request already exists"}, status =400)
            if receiver.id == requestor.id:
                return JsonResponse({"error": "You cannot send a friend request to yourself"}, status=400)
            
            
            
            friend_request= FriendRequest.objects.create(
                requestor=requestor,
                receiver=receiver
                )
                

            data = {
                "id": friend_request.id,
                "requestor": model_to_dict(requestor, fields=["id", "first_name", "last_name", "email"]),
                "receiver": model_to_dict(receiver, fields=["id", "first_name", "last_name", "email"]),
                "status": friend_request.status,
                "created_at": friend_request.created_at.isoformat(),
                }

            token = generate_token(request.user_id)
            return JsonResponse({"friend_request": data,'message':'Friend request sent' ,"token": token}, status =201)
            
        except User.DoesNotExist: return JsonResponse({"error": "User not found"}, status =404)

    
    elif request.method == "GET":
        try:
            current_user = User.objects.get(id=request.user_id)

            friend_requests = FriendRequest.objects.filter(receiver=current_user)

            friends_request_data =[]
            for fr in friend_requests:
                friends_request_data.append({
                    "id":fr.id,
                    "requestor": model_to_dict(fr.requestor, fields=["id", "first_name", "last_name", "email", "profile_pic"]),
                    "status": fr.status,
                    "created_at": fr.created_at.isoformat(),

                })
            token = generate_token(request.user_id)
            return JsonResponse({"friend_requests": friends_request_data, "token":token}, status=200)
        except User.DoesNotExist: return JsonResponse({"error": "User not found"}, status =404)

@token_required
@csrf_exempt
@require_http_methods(["PATCH"])
def update_friend_request(request, user_id, request_id):
    """ PATCH /users/:userId/friend-requests/:requestId Action: accept or decline. Only the receiver can accept/decline a request from requestor
    If I accept, set status='accepted' and both users as friends
    If I decline, set status='denied'
    """
    try:
        print("hello python 81!!!!!")
        # User id matching logged in user
        if int(user_id) != int(request.user_id):
            return JsonResponse({"error": "You are unauthorised to access this page"}, status=403)

        body = json.loads(request.body.decode("utf-8")) if request.body else {}
        action = (body.get("action") or "").strip().lower()
        if action not in ["accept", "decline"]:
            return JsonResponse({"error": "Please either 'accept' or 'decline' this friend request"}, status=400)

        fr = FriendRequest.objects.get(id=request_id)
        print(fr, "FR FR FR")
    except FriendRequest.DoesNotExist:
        return JsonResponse({"error": "Friend request not found"}, status=404)
    except ValueError:
        return JsonResponse({"error": "Invalid IDs"}, status=400)
    
    # only the receiver can accept or decline friend reqquest
    print(fr.receiver.id,"LINE99")
    print(request.user_id, "LINE100")
    if fr.receiver.id != int(request.user_id):
        print(fr.receiver.id != int(request.user_id))
        return JsonResponse({"error": "Not authorised to carry this out"}, status=403)
    print("101 SHSJSJSJSJ")
    # only a pending request can be accepted or declined
    if fr.status != "pending":
        return JsonResponse({"error": "Friend request not pending"}, status=400)
    print("101 SHSJSJSJSJ")
    if action == "accept":
        fr.status = "accepted"
        fr.save()

        # Now that the request is accepted, receiver and rquestor are now officially friends
        receiver = fr.receiver
        requestor = fr.requestor
        receiver.friends.add(requestor)
        requestor.friends.add(receiver)

        msg = "Friend request accepted! You are now Acebook friends"
    else:
        fr.status = "denied"  
        fr.save()
        msg = "Friend request declined"

    token = generate_token(request.user_id)

    data = {
        "id": fr.id,
        "requestor": model_to_dict(fr.requestor, fields=["id", "first_name", "last_name", "email"]),
        "receiver": model_to_dict(fr.receiver, fields=["id", "first_name", "last_name", "email"]),
        "status": fr.status,
        "created_at": fr.created_at.isoformat(),
    }
    return JsonResponse({"friend_request": data, "message": msg, "token": token}, status=200)


@csrf_exempt
@token_required
def get_sent_friend_requests(request, user_id):
    """POST /users/:userId/sent-friend-requests → View friend requests sent by the user"""
    print('LINE 142')
    if request.method != 'POST':
        return JsonResponse({"error": "Method not allowed"}, status=405)

    if request.user_id != int(user_id):
        return JsonResponse({"error": "Unauthorized"}, status=403)

    try:
        user = User.objects.get(id=user_id)
    except User.DoesNotExist:
        return JsonResponse({"error": "User not found"}, status=404)

    sent_requests = user.sent_friend_requests.all().order_by('-created_at')

    data = [
        {
            "id": fr.id,
            "receiver": model_to_dict(fr.receiver, fields=["id", "first_name", "last_name", "email"]),
            "status": fr.status,
            "created_at": fr.created_at.isoformat(),
        }
        for fr in sent_requests
    ]
    print(data, "DATA HELLO HELLO")

    return JsonResponse({"sent_friend_requests": data}, status=200)
