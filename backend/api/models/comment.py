from django.db import models



class Comment(models.Model):
    post = models.ForeignKey('api.Post', on_delete=models.CASCADE, related_name='comments')
    user = models.ForeignKey('api.User', on_delete=models.CASCADE, related_name='comments')
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    likes = models.ManyToManyField('api.User', related_name='liked_comments', blank=True)



    def __str__(self):
        return f'Comment {self.id} by {self.user.first_name} on Post {self.post.id}'