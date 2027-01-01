## Todo app

Create cluster with open ports

`k3d cluster create --port 8082:30080@agent:0 -p 8081:80@loadbalancer --agents 2`


Deploy with 

`kubectl apply -f manifests/deployment.yaml`
`kubectl apply -f todo-app/manifests/service.yaml`

App should be abailable from browser 
`localhost:8082`


#Port forward (local port on host machine to the Pod) 
#`kubectl port-forward deployment/webserver-dep 3000:8080`

