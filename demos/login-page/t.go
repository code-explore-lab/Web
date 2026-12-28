package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

type LoginReq struct {
	Account  string `json:"account"`
	Password string `json:"password"`
}
type LoginResp struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
	Token   string `json:"token,omitempty"`
}

func loginHandler(w http.ResponseWriter, r *http.Request) {
	// 统一 CORS 头
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "POST,OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
	w.Header().Set("Content-Type", "application/json")

	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusOK)
		return
	}
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}
	var req LoginReq
	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		json.NewEncoder(w).Encode(LoginResp{
			Code:    400,
			Message: "bad request " + err.Error(),
		})
		return
	}
	if req.Account == "wk" && req.Password == "qaz123" {
		json.NewEncoder(w).Encode(LoginResp{
			Code:    200,
			Message: "hi " + req.Account,
			Token:   "mock-token-abc123",
		})
		return
	}
	w.WriteHeader(http.StatusUnauthorized)
	json.NewEncoder(w).Encode(LoginResp{Code: 401, Message: "账号或密码错误"})
}
func main() {
	http.HandleFunc("/login", loginHandler)
	addr := ":9090"
	fmt.Println("server st on http://localhost" + addr)
	http.ListenAndServe(addr, nil)
}
